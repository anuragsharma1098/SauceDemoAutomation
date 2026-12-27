export type FieldType = 'string' | 'number' | 'boolean' | 'object' | 'array';
export type Schema = Record<string, FieldType>;

const typeOf = (value: unknown): string => {
  if (Array.isArray(value)) return 'array';
  return value === null ? 'null' : typeof value;
};

/**
 * Compares a response body with a schema and returns one message per mismatch.
 * An empty array means the body is valid. Extra fields are allowed.
 */
export function getSchemaErrors(body: unknown, schema: Schema): string[] {
  if (typeOf(body) !== 'object') return [`expected an object, got ${typeOf(body)}`];

  const record = body as Record<string, unknown>;
  return Object.entries(schema)
    .filter(([field, type]) => typeOf(record[field]) !== type)
    .map(([field, type]) => `${field}: expected ${type}, got ${typeOf(record[field])}`);
}
