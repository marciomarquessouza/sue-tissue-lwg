import { z } from "zod";

export const SUPPORTED_LANGUAGES = ["de-DE", "en-UK", "pt-BR"] as const;

export const languageSchema = z.enum(SUPPORTED_LANGUAGES, "Invalid Language");

export type Language = z.infer<typeof languageSchema>;

export const PLAYER_LANGUAGES = [
  "en-UK",
  "pt-BR",
] as const satisfies readonly Language[];

export const PlayerLanguageSchema = z.enum(PLAYER_LANGUAGES).readonly();

export type PlayerLanguage = z.infer<typeof PlayerLanguageSchema>;

export const DEFAULT_PLAYER_LANGUAGE: PlayerLanguage = "en-UK";

export const LESSON_LANGUAGES = [
  "de-DE",
  "en-UK",
] as const satisfies readonly Language[];

export const LessonLanguageSchema = z.enum(LESSON_LANGUAGES);

export type LessonLanguage = z.infer<typeof LessonLanguageSchema>;

export const DEFAULT_LESSON_LANGUAGE: LessonLanguage = "de-DE";

export type LanguageTarget = "lesson" | "player";

export function createLanguageSchema(target: LanguageTarget = "lesson") {
  const defaultLanguage =
    target === "lesson" ? DEFAULT_LESSON_LANGUAGE : DEFAULT_PLAYER_LANGUAGE;

  return z.preprocess(
    (value) =>
      languageSchema.safeParse(value).success ? value : defaultLanguage,
    languageSchema,
  );
}
