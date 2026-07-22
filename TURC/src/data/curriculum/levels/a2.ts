import { LessonContent } from '../../../types/curriculum';
import { loadCurriculumJson } from '../loader';

export const a2Lessons = loadCurriculumJson<LessonContent[]>(import.meta.url, 'a2.json');
export const a2Lesson: LessonContent = a2Lessons[0];
