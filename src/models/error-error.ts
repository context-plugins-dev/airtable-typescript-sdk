import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithTypeSchema, type ErrorWithType } from "./error-with-type.js";

/** An error response from the Airtable API. */
export type ErrorError = {
  error?: ErrorWithType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorErrorSchema: Schema<ErrorError> = s.object<ErrorError>(
  {
    error: s.optional(s.lazy(() => errorWithTypeSchema)),
  },
  { additionalProperties: s.json() },
);
