/**
 * Runs a unit of work atomically. Repositories used inside `work` automatically
 * join the transaction, so application code never handles a transaction object.
 */
export abstract class UnitOfWork {
  abstract runInTransaction<T>(work: () => Promise<T>): Promise<T>;
}
