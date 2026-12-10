/** Read-only view of a country, as exposed to other modules. */
export interface CountryDto {
  id: number;
  name: string;
  iso3?: string;
  numericCode?: string;
  iso2?: string;
  phoneCode?: string;
  capital?: string;
  currency?: string;
  currencyName?: string;
  currencySymbol?: string;
  tld?: string;
  native?: string;
  region?: string;
  regionId?: number;
  subregion?: string;
  subregionId?: number;
  nationality?: string;
  timezones?: string;
  translations?: string;
  latitude?: number;
  longitude?: number;
  emoji?: string;
  emojiU?: string;
  createdAt?: Date;
  updatedAt?: Date;
  flag?: number;
  wikiDataId?: string;
}

/** Read-only view of a state, as exposed to other modules. */
export interface StateDto {
  id: number;
  name: string;
  countryId: number;
  countryCode: string;
  fipsCode?: string;
  iso2?: string;
  type?: string;
  latitude?: number;
  longitude?: number;
  createdAt?: Date;
  updatedAt?: Date;
  flag?: number;
  wikiDataId?: string;
}
