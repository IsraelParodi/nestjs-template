# Arquitectura: monolito modular hexagonal

Este proyecto es un **monolito modular**. Cada carpeta de `src/` (excepto `shared/`)
es un **módulo de negocio**: un _bounded context_ con arquitectura **hexagonal**
(puertos y adaptadores). Los módulos se despliegan juntos, pero están desacoplados
como si fueran servicios independientes. Cualquiera podría extraerse a un
microservicio cambiando solo sus adaptadores.

Las reglas de este documento **no son una convención: las verifica ESLint**
(`eslint.config.mjs`, regla `no-restricted-imports`). `npm run lint` falla si se rompen.

---

## 1. Mapa de módulos

| Módulo          | Responsabilidad                                      | API pública (`public-api`)                                 |
| --------------- | ---------------------------------------------------- | ---------------------------------------------------------- |
| `users`         | Usuarios, roles y permisos                           | `UsersApi` + eventos `UserRegistered`, `UserAccessChanged` |
| `iam`           | Autenticación: login, tokens, reset de contraseña    | Evento `PasswordResetRequested`                            |
| `localities`    | Catálogo de países y estados                         | `LocalitiesApi`                                            |
| `lov`           | Listas de valores (catálogos parametrizables)        | `LovApi`                                                   |
| `contact-us`    | Solicitudes de contacto                              | Evento `ContactRequestSubmitted`                           |
| `complains`     | Libro de reclamaciones                               | Evento `ComplaintFiled`                                    |
| `quotations`    | Cotizaciones                                         | — (no lo consume nadie)                                    |
| `notifications` | Emails y SMS                                         | — (solo **escucha** eventos)                               |
| `shared`        | _Shared kernel_ técnico (no es un módulo de negocio) | —                                                          |

Dependencias síncronas (consumidor → API pública que usa):

```
iam         → users
users       → localities
lov         → users
contact-us  → localities
complains   → localities, lov
quotations  → localities, lov
```

Eventos (emisor → suscriptor):

```
users       ─ UserRegistered, UserAccessChanged ─┐
iam         ─ PasswordResetRequested ────────────┤
contact-us  ─ ContactRequestSubmitted ───────────┼──► notifications
complains   ─ ComplaintFiled ────────────────────┘
```

Las dependencias forman un grafo **acíclico**. Para romper el ciclo `users ↔ iam`,
los roles y permisos viven en `users`, y `iam` se limita a autenticar.

---

## 2. Comunicación entre módulos: ¿API o eventos?

| Usa **API pública** (síncrona) cuando…                                                                          | Usa **eventos de integración** cuando…                                               |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| necesitas **una respuesta** para continuar (consultar un país, validar un valor de LOV, verificar credenciales) | comunicas que **algo ya ocurrió** y otros reaccionan (enviar un email de bienvenida) |
| el llamador **depende** del resultado                                                                           | el emisor **no debe conocer** a los consumidores                                     |
| ejemplo: `iam` → `UsersApi.verifyCredentials()`                                                                 | ejemplo: `users` publica `UserRegisteredEvent` → `notifications`                     |

### API pública

- Cada módulo expone una **clase abstracta** (`UsersApi`, `LocalitiesApi`, `LovApi`)
  y DTOs planos en `public-api/`. Una _facade_ de `application/` la implementa.
- El `@Module` **exporta solo ese token**: `exports: [UsersApi]`. Repositorios,
  entidades y casos de uso son privados. Nest no los resolvería desde otro módulo
  aunque alguien los importara.
- **El consumidor no usa la API ajena directamente en su núcleo.** Define su propio
  puerto de salida (_anti-corruption layer_) con el vocabulario que necesita, y un
  adaptador de infraestructura lo implementa llamando a la API:

  ```
  iam/application/ports/outbound/user-accounts.port.ts         ← puerto propio (UserAccounts)
  iam/infrastructure/adapters/users/users-accounts.adapter.ts  ← adaptador → UsersApi
  ```

  Así, si `users` cambia o pasa a ser un microservicio HTTP, solo cambia el adaptador.

### Eventos de integración

- Viven en `public-api/events/` del módulo **emisor** y extienden `IntegrationEvent`.
- Se publican con el puerto `EventBus` (`shared/application/events`).
- Para suscribirse, se anota un método de un provider con `@OnIntegrationEvent(MiEvento)`.
  `InProcessEventBus` descubre los handlers al arrancar.
- **Semántica actual: síncrona.** `publish()` espera a todos los handlers y propaga
  sus errores. Se eligió así para conservar el comportamiento previo (si falla el
  email, la petición responde 500). Para que los efectos secundarios no bloqueen ni
  hagan fallar la petición, cambia la implementación de `EventBus` por una asíncrona
  (cola, outbox, BullMQ…). Ningún módulo tiene que cambiar.

### Datos de otros módulos

- **Por id, nunca por entidad.** Un módulo guarda `countryId` o `createdById`, no una
  relación ORM a la entidad ajena. La integridad referencial se mantiene en BD con
  `@ForeignKey('countries')` de TypeORM, que apunta a la tabla y no a la clase.
- Si la respuesta HTTP necesita datos ajenos (p. ej. el país completo), un
  **assembler** de `application/read-models/` los obtiene por el puerto ACL, **en
  lote**, para evitar N+1.

---

## 3. Capas de un módulo

```
src/<modulo>/
├── domain/                 # Núcleo: entidades, value objects, errores de dominio.
│   ├── entities/           #   TypeScript puro: sin Nest, sin TypeORM, sin HTTP.
│   ├── value-objects/
│   └── errors/             #   extienden NotFoundError, ConflictError, ValidationError…
├── application/            # Casos de uso: orquestan el dominio mediante puertos.
│   ├── ports/
│   │   ├── inbound/        #   Contratos de casos de uso (clases abstractas).
│   │   └── outbound/       #   Lo que el módulo necesita del exterior: repositorios, ACLs.
│   ├── use-cases/          #   Implementaciones de los puertos de entrada.
│   ├── commands/           #   Datos de entrada de los casos de uso (no son DTOs HTTP).
│   ├── read-models/        #   Vistas y assemblers para las respuestas.
│   └── <modulo>.facade.ts  #   Implementación de la API pública (si existe).
├── infrastructure/         # Adaptadores de salida (driven).
│   ├── persistence/typeorm/{entities,mappers,repositories}/
│   ├── adapters/<otro-modulo>/   # ACL: implementa un puerto propio llamando a la API de otro módulo.
│   └── config/
├── presentation/http/      # Adaptadores de entrada (driving): controllers, DTOs, validadores.
├── public-api/             # Lo ÚNICO que otros módulos pueden importar.
└── <modulo>.module.ts      # Composition root: enlaza puertos con adaptadores.
```

### Reglas de dependencia (verificadas por ESLint)

| Capa                 | Puede importar                                       | No puede importar                                                                                                                                      |
| -------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `domain`             | `@shared/domain`                                     | `@nestjs/*`, `typeorm`, `class-validator`, capas externas                                                                                              |
| `application`        | `domain`, `@shared/application`, `public-api` ajenas | `typeorm`, `express`, `@nestjs/{typeorm,jwt,config,core}`, `infrastructure`, `presentation`. De `@nestjs/common` solo `Injectable`, `Inject`, `Logger` |
| `infrastructure`     | todo lo del módulo excepto `presentation`            | `presentation`                                                                                                                                         |
| `presentation`       | puertos de entrada, `commands`, `read-models`        | `use-cases` (implementaciones), `persistence`, `typeorm`                                                                                               |
| `public-api`         | `@shared/*`                                          | internos del propio módulo (`domain`, `application`…)                                                                                                  |
| cualquier archivo    | `@<otro>/public-api`                                 | cualquier otra ruta de otro módulo (`@users/domain/...`)                                                                                               |
| `<modulo>.module.ts` | además, `@<otro>/<otro>.module`                      | —                                                                                                                                                      |
| `shared/**`          | —                                                    | cualquier módulo de negocio                                                                                                                            |

---

## 4. Shared kernel (`src/shared`)

Solo contiene piezas **técnicas y genéricas**, nunca lógica de negocio:

- `domain/errors`: jerarquía `DomainError` (`NotFoundError`, `ConflictError`,
  `ValidationError`, `UnauthorizedError`, `ForbiddenError`, `ExternalServiceError`).
  `GlobalExceptionFilter` traduce cada tipo a su código HTTP, así que el dominio
  nunca lanza `HttpException`.
- `domain/user-reference.ts`: `UserReference { id }` para los campos de auditoría.
- `application/`: puertos genéricos (`UnitOfWork`, `PasswordHasher`, `EventBus`) y paginación.
- `infrastructure/`: sus implementaciones (`TypeOrmUnitOfWork`, `BcryptPasswordHasher`,
  `InProcessEventBus`), la entidad base `AuditEntity` y piezas HTTP (decoradores `@Auth`,
  `@Roles`, `@ActiveUser`, filtros, interceptores, middleware).

`SharedModule` es `@Global()`: sus puertos se inyectan en cualquier módulo sin importarlo.

### Transacciones

Los casos de uso no conocen `EntityManager`:

```ts
await this.unitOfWork.runInTransaction(async () => {
  const saved = await this.repository.save(complaint);
  saved.assignCode();
  return this.repository.save(saved);
});
```

`TypeOrmUnitOfWork` guarda el `EntityManager` de la transacción en un `AsyncLocalStorage`
(`TypeOrmTransactionContext`). Los repositorios que piden su `Repository` a ese contexto
se unen a la transacción en curso sin recibir parámetros extra. Ver `complains` y
`quotations`. En `quotations`, `CreateQuotationTransactionalService` **decora** el caso
de uso normal con la transacción.

---

## 5. Receta: crear un módulo nuevo

1. `src/<modulo>/domain`: entidades puras y errores que extienden los de `@shared/domain/errors`.
2. `application/ports/outbound`: un repositorio abstracto, más un puerto ACL por cada otro módulo que necesites.
3. `application/ports/inbound` + `use-cases`: una clase abstracta y su implementación `@Injectable()`.
4. `infrastructure/persistence/typeorm`: entidad (extiende `AuditEntity`), mapper y repositorio.
   Referencia datos ajenos por id con `@ForeignKey('<tabla>')`.
5. `infrastructure/adapters/<otro-modulo>`: adaptadores ACL hacia `@<otro>/public-api`.
6. `presentation/http`: controller → convierte DTO a command → puerto de entrada → mapea la respuesta.
7. `public-api/` (solo si otros lo necesitan): API abstracta + DTOs + eventos.
   Su _facade_ va en `application/`.
8. `<modulo>.module.ts`: `{ provide: Puerto, useClass: Adaptador }` y `exports: [MiApi]` como máximo.
9. Añadir el alias `@<modulo>/*` en `tsconfig.json` y `test/jest-e2e.json`, el nombre al array `MODULES`
   de `eslint.config.mjs`, y el módulo a `app.module.ts`.
10. `npm run lint` debe pasar sin violaciones de fronteras.
