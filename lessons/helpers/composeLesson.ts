import {
  Lesson,
  LessonDefinition,
  LessonEntryStep,
  LessonLocale,
} from "@/server/schemas/lesson";

interface ComposeLessonOptions {
  lesson: LessonDefinition;
  locale: LessonLocale;
}

export function composeLesson({
  lesson,
  locale,
}: ComposeLessonOptions): Lesson {
  return {
    id: lesson.id,
    limits: lesson.limits,
    title: locale.title,

    entries: Object.entries(lesson.entries).map(([id, entry]) => {
      const localizedEntry = locale.entries[id];

      if (!localizedEntry) {
        throw new Error(`Missing locale for lesson entry: ${id}`);
      }

      return {
        id,
        sequence: entry.sequence,
        target: entry.target,
        type: entry.type,
        enabledSteps: entry.enabledSteps,
        audio: `/${entry.audio}`,
        reference: localizedEntry.reference,
        concept: localizedEntry.concept,
        description: localizedEntry.description,
        examples: localizedEntry.examples,

        steps: Object.entries(localizedEntry.steps).map(([type, step]) => ({
          type,
          ...step,
        })) as LessonEntryStep[],
      };
    }),
  };
}
