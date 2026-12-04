import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorWithTypeAirtableCommentsApi = {
  /** The type of error (e.g., AUTHENTICATION_REQUIRED, NOT_FOUND, INVALID_REQUEST). */
  type: string;
  /** A human-readable description of the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorWithTypeAirtableCommentsApiSchema: Schema<ErrorWithTypeAirtableCommentsApi> =
  s.object<ErrorWithTypeAirtableCommentsApi>(
    {
      type: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
