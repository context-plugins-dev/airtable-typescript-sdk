import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the view. */
export const TypeViewSchema = {
  Grid: "grid",
  Form: "form",
  Calendar: "calendar",
  Gallery: "gallery",
  Kanban: "kanban",
  Timeline: "timeline",
  Block: "block",
} as const;
export type TypeViewSchema = (typeof TypeViewSchema)[keyof typeof TypeViewSchema] | (string & {});

export const typeViewSchemaSchema: EnumSchema<TypeViewSchema> = s.enumOf<TypeViewSchema>(TypeViewSchema);
