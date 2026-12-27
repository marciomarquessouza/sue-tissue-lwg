import { TRAILS_DIRECTORY } from "@/constants/trails";
import {
  DEFAULT_ROUTE,
  TrailFiles,
  TrailPathNamesSchema,
  TrailRoutes,
} from "@/server/schemas/trail";
import fs from "node:fs/promises";
import path from "node:path";

export async function loadTrailFiles(
  route: TrailRoutes = DEFAULT_ROUTE,
  filters: string[] = [],
): Promise<TrailFiles> {
  const trailsPath = path.join(process.cwd(), TRAILS_DIRECTORY, route);

  try {
    await fs.access(trailsPath);
  } catch {
    throw new Error(`Invalid trail path "${trailsPath}"`);
  }

  const entries = await fs.readdir(trailsPath, { recursive: true });

  const inkFiles = entries.filter(
    (file) =>
      file.endsWith(".ink") &&
      (filters.length === 0 ||
        filters.every((filter) => file.includes(filter))),
  );

  const pathAndStory = await Promise.all(
    inkFiles.map(async (file) => {
      const fileName = file.replace(/\.ink$/, "");
      const result = TrailPathNamesSchema.safeParse(fileName);

      if (!result.success) {
        throw new Error(
          `Invalid trail path "${file}": ${result.error.message}`,
        );
      }

      const fullPath = path.join(trailsPath, file);
      const content = await fs.readFile(fullPath, "utf-8");

      return [fileName, content] as const;
    }),
  );

  return {
    [route]: Object.fromEntries(pathAndStory),
  };
}
