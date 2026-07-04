import type { Question, StudyNote, Chapter } from '@/types';
import { CHAPTER_SUBJECT } from '@/types';

// 兼容旧数据：缺 questionType 视为 single；缺 subject 按 chapter 反查
export function ensureQuestion(q: any): Question {
  const result = { ...q };
  if (!result.questionType) result.questionType = 'single';
  if (!result.chapter && result.category) result.chapter = result.category;
  if (!result.subject && result.chapter) {
    result.subject = CHAPTER_SUBJECT[result.chapter as Chapter] ?? 'cs';
  }
  return result as Question;
}

// 兼容旧笔记：缺 subject 按 chapter 反查
export function ensureNote(n: any): StudyNote {
  const result = { ...n };
  if (!result.chapter && result.category) result.chapter = result.category;
  if (!result.subject && result.chapter) {
    result.subject = CHAPTER_SUBJECT[result.chapter as Chapter] ?? 'cs';
  }
  return result as StudyNote;
}
