import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Airtable uses Bearer token authentication. Provide a personal access token or OAuth access
   * token with schema.bases:read or schema.bases:write scopes.
   *
   * @remarks
   * Unset, it is read from `AIRTABLE_BEARER_AUTH`.
   */
  readonly bearerAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /** Airtable API v0 production server */
    default?: {
      baseUrl?: string;
    };
    /** Airtable API v0 production server */
    defaultAirtableScimGroupsApi?: {
      baseUrl?: string;
    };
  };
};
