import { LessonContent } from '../../../types/curriculum';
import { loadCurriculumJson } from '../loader';

export const b2Lessons = loadCurriculumJson<LessonContent[]>(import.meta.url, 'b2.json');
export const b2Lesson: LessonContent = b2Lessons[0];
