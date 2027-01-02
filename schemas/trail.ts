import { z } from "zod";
import { trailRouteNames } from "../trails/generated/trailRouteNames";

export const TrailRouteNameSchema = z.enum(trailRouteNames);

export type TrailRoutes = z.infer<typeof TrailRouteNameSchema>;

export const DEFAULT_ROUTE = "route_default";

export const TrailPathNames = [
  "cell_bed_interaction",
  "cell_desk_interaction",
  "cell_food_interaction",
  "cell_rat_interaction",
  "daily_reflection",
  "dream_game",
  "final_challenge",
  "final_dialogue",
  "ghost_offering",
  "lesson_announcement",
  "post_lesson",
  "pre_lesson",
] as const;

export const TrailPathNamesSchema = z.enum(TrailPathNames);

export type TrailPathNames = z.infer<typeof TrailPathNamesSchema>;

export const TrailFilesSchema = z.partialRecord(
  TrailRouteNameSchema,
  z.partialRecord(TrailPathNamesSchema, z.string()),
);

export type TrailFiles = z.infer<typeof TrailFilesSchema>;
