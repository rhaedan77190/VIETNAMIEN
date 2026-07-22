import { a2Lessons, a2Lesson } from './levels/a2';
import { b1Lessons, b1Lesson } from './levels/b1';
import { b2Lessons, b2Lesson } from './levels/b2';
import { c1Lessons, c1Lesson } from './levels/c1';
import { c2Lessons, c2Lesson } from './levels/c2';
import { LessonContent, CEFRLevel } from '../../types/curriculum';

export { a2Lesson, b1Lesson, b2Lesson, c1Lesson, c2Lesson };

export const allLessons: Record<CEFRLevel, LessonContent[]> = {
  A2: a2Lessons,
  B1: b1Lessons,
  B2: b2Lessons,
  C1: c1Lessons,
  C2: c2Lessons
};

export * from '../../types/curriculum';
export * from './repository';
