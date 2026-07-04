// ===== 学科与章节 =====
export type Subject = 'cs' | 'math' | 'other';

export type Chapter =
  | 'http' | 'crawler' | 'requests' | 'beautifulsoup'
  | 'nlp' | 'numpy' | 'pandas' | 'visualization' | 'python'
  | 'calculus' | 'linear_algebra'
  | 'statistics' | 'microeconomics';

// 单一事实来源：学科 → 章节清单
export const SUBJECT_CHAPTERS: Record<Subject, Chapter[]> = {
  cs: ['http', 'crawler', 'requests', 'beautifulsoup', 'nlp', 'numpy', 'pandas', 'visualization', 'python'],
  math: ['calculus', 'linear_algebra'],
  other: ['statistics', 'microeconomics'],
};

// 反查：章节 → 学科
export const CHAPTER_SUBJECT: Record<Chapter, Subject> = (() => {
  const map = {} as Record<Chapter, Subject>;
  (Object.keys(SUBJECT_CHAPTERS) as Subject[]).forEach((subj) => {
    SUBJECT_CHAPTERS[subj].forEach((ch) => {
      map[ch] = subj;
    });
  });
  return map;
})();

export const SUBJECT_LABELS: Record<Subject, string> = {
  cs: '计算机/编程类',
  math: '数学类',
  other: '其他学科',
};

export const CHAPTER_LABELS: Record<Chapter, string> = {
  http: 'HTTP协议',
  crawler: '爬虫合规',
  requests: 'requests库',
  beautifulsoup: 'Beautiful Soup',
  nlp: '中文NLP',
  numpy: 'NumPy数组',
  pandas: 'Pandas数据',
  visualization: '数据可视化',
  python: 'Python基础',
  calculus: '高等数学',
  linear_algebra: '线性代数',
  statistics: '统计学',
  microeconomics: '微观经济学',
};

// ===== Question 判别联合（按题型区分） =====
interface BaseQuestion {
  number: number;
  subject: Subject;
  chapter: Chapter;
  question: string;
  explanation: string;
}

export interface SingleChoiceQuestion extends BaseQuestion {
  questionType: 'single';
  options: { label: string; value: string }[];
  answer: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  questionType: 'multiple';
  options: { label: string; value: string }[];
  answer: string;
  partialCredit?: boolean;
}

export interface TrueFalseQuestion extends BaseQuestion {
  questionType: 'truefalse';
  options: { label: string; value: string }[];
  answer: '正确' | '错误';
}

export interface FillBlankQuestion extends BaseQuestion {
  questionType: 'fillblank';
  blanks: number;
  acceptableAnswers: string[][];
  matchMode?: 'exact' | 'loose' | 'numeric';
  standardAnswer: string;
}

export type Question =
  | SingleChoiceQuestion
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | FillBlankQuestion;

export type QuestionType = Question['questionType'];

// ===== StudyNote =====
export interface StudyNote {
  id: string;
  subject: Subject;
  chapter: Chapter;
  subcategory: string;
  title: string;
  content: string;
  examples?: string;
  tags?: string[];
}

// 兼容旧代码的导出（已废弃，新代码请用 Subject/Chapter）
export interface UserAnswer {
  questionNumber: number;
  selectedAnswer: string | null;
}
