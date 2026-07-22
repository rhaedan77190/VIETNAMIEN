import { LessonContent } from '../../../types/curriculum';
import { loadCurriculumJson } from '../loader';

export const b1Lessons = loadCurriculumJson<LessonContent[]>(import.meta.url, 'b1.json');
export const b1Lesson: LessonContent = b1Lessons[0];
