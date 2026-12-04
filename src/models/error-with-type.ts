import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorWithType = {
  /** The type of error. */
  type: string;
  /** A human-readable description of the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorWithTypeSchema: Schema<ErrorWithType> = s.object<ErrorWithType>(
  {
    type: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
