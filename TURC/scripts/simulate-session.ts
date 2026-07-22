import { getLessonsByLevel } from '../src/data/curriculum/repository';

console.log('--- CLI Session Simulation Script ---');
const a2Lessons = getLessonsByLevel('A2');
console.log(`Loaded A2 Lessons: ${a2Lessons.length}`);
if (a2Lessons.length > 0) {
  console.log(`Lesson Title: ${a2Lessons[0].title}`);
  console.log(`Vocabulary items count: ${a2Lessons[0].vocabulary.length}`);
  console.log(`Grammar rules count: ${a2Lessons[0].grammar.length}`);
  console.log(`Exercises count: ${a2Lessons[0].exercises.length}`);
}
console.log('Session simulation completed successfully.');
