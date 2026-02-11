export interface Data {
  identifier: string;
  version: number;
  type: string;
  asOfUtcTimestamp: number;
  sortState: SortState;
  filters: Filters;
  headers: Header[];
  content: Content;
  sources: Source[];
  productValuesResult: null;
  productTypes: null;
}

export interface SortState {
  field: string;
  order: string;
  topNavSortFields: SortField[];
}

export interface SortField {
  identifier: string;
  type: FieldType;
  label: string;
  sortOrder: string;
}

export type FieldType =
  | "provider"
  | "product"
  | "affiliate_button"
  | "recommendation"
  | "overall_rating"
  | "price_rating"
  | "text"
  | "number"
  | "boolean"
  | "mobile_payment"
  | "customer_support";

export interface Filters {
  hideRecommendationFilter: boolean;
  categories: FiltersCategory[];
  products: FiltersProduct[];
}

export interface FiltersCategory {
  groupLabel: string;
  items: Item[];
}

export interface Item {
  identifier: string;
  label: string;
  info: null;
  instant: boolean;
  products: string[];
}

export interface FiltersProduct {
  identifier: string;
  label: string;
  providerName: string;
}

export interface Header {
  identifier: string;
  label: string;
  type: FieldType;
  info: null | string;
  sortable: boolean;
}

export interface Content {
  highlights: never[];
  products: Product[];
}

export interface Product {
  identifier: string;
  providerIdentifier: string;
  name: string;
  providerName: string;
  type: TypeClass;
  categories: Category[];
}

export interface TypeClass {
  identifier: string;
  label: string;
}

export interface Category {
  categoryIdentifier: string;
  type: FieldType;
  info: null | string;
  detail: Detail;
}

export interface Detail {
  logoUrl?: string;
  text?: null | string;
  url?: null | string;
  recommendation?: boolean;
  deal?: null;
  value?: boolean | number | null | string;
  defaultReasonOfNonRecommendation?: string;
  max?: number;
  links?: null;
  suffix?: "€";
  googlePay?: boolean;
  applePay?: boolean;
  web?: boolean;
  email?: boolean;
  phone?: boolean;
  chat?: boolean;
  branch?: boolean;
}

export interface Source {
  text: string;
  url: null;
}
