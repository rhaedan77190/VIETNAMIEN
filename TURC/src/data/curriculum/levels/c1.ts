import { LessonContent } from '../../../types/curriculum';
import { loadCurriculumJson } from '../loader';

export const c1Lessons = loadCurriculumJson<LessonContent[]>(import.meta.url, 'c1.json');
export const c1Lesson: LessonContent = c1Lessons[0];
