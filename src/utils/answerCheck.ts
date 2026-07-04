import type { Question, MultipleChoiceQuestion } from '@/types';

// 用户答案的统一类型：单选/判断为 string，多选为排序字符串，填空为 string[]
export type UserAnswerValue = string | string[] | null;

// 多选答案归一化：数组或字符串 → 排序去重字符串（如 'BDA' → 'ABD'）
export function normalizeMulti(input: string | string[]): string {
  const arr = Array.isArray(input) ? input : input.split('');
  return [...new Set(arr.filter(Boolean))].sort().join('');
}

// 填空答案归一化：根据 matchMode 处理
export function normalizeBlank(s: string, mode: 'exact' | 'loose' | 'numeric' = 'loose'): string {
  if (mode === 'exact') return s;
  if (mode === 'numeric') {
    const n = Number(s);
    return isNaN(n) ? s.trim() : String(n);
  }
  // loose: 去空白、转小写、去常见标点
  return s.trim().toLowerCase().replace(/\s+/g, '').replace(/[，。、,.]/g, '');
}

// 判定答案是否正确
export function isAnswerCorrect(q: Question, user: UserAnswerValue): boolean {
  switch (q.questionType) {
    case 'single':
    case 'truefalse':
      return user === q.answer;
    case 'multiple': {
      if (typeof user !== 'string' || !user) return false;
      return normalizeMulti(user) === normalizeMulti(q.answer);
    }
    case 'fillblank': {
      if (!Array.isArray(user)) return false;
      const mode = q.matchMode ?? 'loose';
      return q.acceptableAnswers.every((accepts, i) => {
        const u = normalizeBlank(user[i] ?? '', mode);
        return accepts.some((a) => normalizeBlank(a, mode) === u);
      });
    }
  }
}

// 多选题部分得分：选对个数/应选个数；多选/错选不得分
export function partialScore(q: MultipleChoiceQuestion, user: string): number {
  if (typeof user !== 'string' || !user) return 0;
  const sel = new Set(user.split(''));
  const ans = new Set(q.answer.split(''));
  let hit = 0;
  let miss = 0;
  sel.forEach((s) => (ans.has(s) ? hit++ : miss++));
  if (miss > 0) return 0;
  return hit / ans.size;
}

// 判断该题是否已作答
export function isAnswered(v: UserAnswerValue, type: string): boolean {
  if (type === 'fillblank') return Array.isArray(v) && v.some((x) => x && x.trim());
  if (type === 'multiple') return typeof v === 'string' && v.length > 0;
  return typeof v === 'string' && v.length > 0;
}
