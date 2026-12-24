import { type RawBuilder, sql } from 'kysely';

export function json<T>(object: T): RawBuilder<T> {
  return sql`cast (${JSON.stringify(object)} as jsonb)`;
}

export type Simplify<T> = {
  [K in keyof T]: T[K];
};

export type ChangeFieldIn<T, KF extends keyof T, TF> = {
  [K in keyof Omit<T, KF>]: T[K];
} & {
  [P in KF]: TF;
};

type CamelToSnake<S extends string> = S extends `${infer T}${infer U}`
  ? `${T extends Capitalize<T> ? '_' : ''}${Lowercase<T>}${CamelToSnake<U>}`
  : S;

export type SnakeCaseKeys<T> = {
  [K in keyof T as CamelToSnake<K & string>]: T[K];
};
