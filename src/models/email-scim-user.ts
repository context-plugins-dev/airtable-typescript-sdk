import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailScimUser = {
  /** The email address. */
  value?: string;
  /** The type of email (e.g., work). */
  type?: string;
  /** Whether this is the primary email. */
  primary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const emailScimUserProperties: s.Shape<EmailScimUser> = {
  value: s.optional(s.string()),
  type: s.optional(s.string()),
  primary: s.optional(s.boolean()),
};

export const emailScimUserInternalSchema: Schema<EmailScimUser> = s.object<EmailScimUser>(
  emailScimUserProperties,
  { additionalProperties: s.json() },
);

export const emailScimUserSchema: Schema<EmailScimUser> = s.lazySchema(() =>
  s.object<EmailScimUser>(
    {
      ...emailScimUserProperties,
      value: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
