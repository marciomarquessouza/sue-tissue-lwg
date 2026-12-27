import { DEFAULT_ROUTE, TrailFiles, TrailRoutes } from "@/server/schemas/trail";
import { loadTrailFiles } from "../loaders/loadTrailFiles";

export async function getTrailFiles(
  route: TrailRoutes,
  filters: string[] = [],
) {
  const files: TrailFiles = {};
  const routes = new Set<TrailRoutes>([DEFAULT_ROUTE, route]);

  for (const route of routes) {
    const trailFiles = await loadTrailFiles(route, filters);
    files[route] = trailFiles[route];
  }

  return files;
}
