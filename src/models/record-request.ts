import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordRequest = {
  /**
   * A mapping of field names (or field IDs when returnFieldsByFieldId is true) to their cell
   * values. The structure depends on the field types defined in the table schema.
   */
  fields: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordRequestSchema: Schema<RecordRequest> = s.object<RecordRequest>(
  {
    fields: s.record(s.string(), s.unknown()),
  },
  { additionalProperties: s.json() },
);
