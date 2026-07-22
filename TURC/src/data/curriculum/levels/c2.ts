import { LessonContent } from '../../../types/curriculum';
import { loadCurriculumJson } from '../loader';

export const c2Lessons = loadCurriculumJson<LessonContent[]>(import.meta.url, 'c2.json');
export const c2Lesson: LessonContent = c2Lessons[0];
