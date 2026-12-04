import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemberScimGroupCreateRequest = {
  /** The ID of the member user. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberScimGroupCreateRequestSchema: Schema<MemberScimGroupCreateRequest> =
  s.object<MemberScimGroupCreateRequest>(
    {
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
