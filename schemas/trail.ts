import { z } from "zod";
import { trailRouteNames } from "../trails/generated/trailRouteNames";

export const TrailRouteNameSchema = z.enum(trailRouteNames);

export type TrailRoutes = z.infer<typeof TrailRouteNameSchema>;

export const DEFAULT_ROUTE = "route_default";

export const TrailPathNames = [
  "daily_reflection",
  "lesson_announcement",
  "pre_lesson",
  "post_lesson",
  "ghost_offering",
  "dream_game",
  "final_challenge",
  "final_dialogue",
] as const;

export const TrailPathNamesSchema = z.enum(TrailPathNames);

export type TrailPathNames = z.infer<typeof TrailPathNamesSchema>;

export const TrailFilesSchema = z.partialRecord(
  TrailRouteNameSchema,
  z.partialRecord(TrailPathNamesSchema, z.string()),
);

export type TrailFiles = z.infer<typeof TrailFilesSchema>;
