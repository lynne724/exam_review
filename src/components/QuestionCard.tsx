import { Check, X } from 'lucide-react';
import type { Question, SingleChoiceQuestion, MultipleChoiceQuestion, TrueFalseQuestion, FillBlankQuestion } from '@/types';
import { CHAPTER_LABELS } from '@/types';
import { isAnswerCorrect, type UserAnswerValue } from '@/utils/answerCheck';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: UserAnswerValue;
  onSelect: (answer: UserAnswerValue) => void;
  showResult: boolean;
}

const TYPE_LABELS: Record<string, string> = {
  single: '单选题',
  multiple: '多选题',
  truefalse: '判断题',
  fillblank: '填空题',
};

const TYPE_COLORS: Record<string, string> = {
  single: 'bg-blue-100 text-blue-700',
  multiple: 'bg-purple-100 text-purple-700',
  truefalse: 'bg-amber-100 text-amber-700',
  fillblank: 'bg-teal-100 text-teal-700',
};

export function QuestionCard({ question, selectedAnswer, onSelect, showResult }: QuestionCardProps) {
  const isCorrect = isAnswerCorrect(question, selectedAnswer);

  const renderOptions = () => {
    switch (question.questionType) {
      case 'single':
        return <SingleChoiceUI q={question} selected={selectedAnswer as string | null} onSelect={onSelect} showResult={showResult} />;
      case 'multiple':
        return <MultipleChoiceUI q={question} selected={(selectedAnswer as string) || ''} onSelect={onSelect} showResult={showResult} />;
      case 'truefalse':
        return <TrueFalseUI q={question} selected={selectedAnswer as string | null} onSelect={onSelect} showResult={showResult} />;
      case 'fillblank':
        return <FillBlankUI q={question} selected={(selectedAnswer as string[]) || []} onSelect={onSelect} showResult={showResult} />;
    }
  };

  const getCorrectAnswerText = () => {
    switch (question.questionType) {
      case 'single':
      case 'truefalse':
        return question.answer;
      case 'multiple':
        return question.answer;
      case 'fillblank':
        return question.standardAnswer;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {CHAPTER_LABELS[question.chapter]}
        </span>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2 py-1 rounded ${TYPE_COLORS[question.questionType]}`}>
            {TYPE_LABELS[question.questionType]}
          </span>
          <span className="text-lg font-bold text-primary-600">第 {question.number} 题</span>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-gray-800 mb-4 leading-relaxed">
        {question.question}
      </h3>

      {renderOptions()}

      {showResult && (
        <div className={`mt-4 p-4 rounded-lg ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? (
              <Check className="w-5 h-5 text-green-500" />
            ) : (
              <X className="w-5 h-5 text-red-500" />
            )}
            <span className={`font-semibold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {isCorrect ? '回答正确' : '回答错误'}
            </span>
          </div>
          {!isCorrect && (
            <p className="text-sm text-red-600 mb-2">
              正确答案：<span className="font-bold">{getCorrectAnswerText()}</span>
            </p>
          )}
          <div className="bg-white rounded-lg p-3">
            <p className="text-sm font-medium text-gray-700 mb-1">解析：</p>
            <p className="text-sm text-gray-600 leading-relaxed">{question.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ===== 单选题 =====
function SingleChoiceUI({ q, selected, onSelect, showResult }: {
  q: SingleChoiceQuestion;
  selected: string | null;
  onSelect: (v: UserAnswerValue) => void;
  showResult: boolean;
}) {
  const getOptionStyle = (label: string) => {
    const base = 'w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center gap-3 cursor-pointer text-left';
    if (!showResult) {
      return selected === label ? `${base} border-primary-500 bg-primary-50` : `${base} border-gray-200 hover:border-primary-300 hover:bg-gray-50`;
    }
    if (label === q.answer) return `${base} border-green-500 bg-green-50`;
    if (selected === label) return `${base} border-red-500 bg-red-50`;
    return `${base} border-gray-200 bg-gray-50 opacity-60`;
  };

  return (
    <div className="space-y-3">
      {q.options.map((opt) => (
        <button key={opt.label} disabled={showResult} onClick={() => !showResult && onSelect(opt.label)} className={getOptionStyle(opt.label)}>
          <span className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 font-medium flex-shrink-0">
            {opt.label}
          </span>
          <span className="flex-1">{opt.value}</span>
          {showResult && opt.label === q.answer && <Check className="w-5 h-5 text-green-500 flex-shrink-0" />}
          {showResult && selected === opt.label && opt.label !== q.answer && <X className="w-5 h-5 text-red-500 flex-shrink-0" />}
        </button>
      ))}
    </div>
  );
}

// ===== 多选题 =====
function MultipleChoiceUI({ q, selected, onSelect, showResult }: {
  q: MultipleChoiceQuestion;
  selected: string;
  onSelect: (v: UserAnswerValue) => void;
  showResult: boolean;
}) {
  const toggle = (label: string) => {
    const set = new Set(selected.split('').filter(Boolean));
    set.has(label) ? set.delete(label) : set.add(label);
    onSelect([...set].sort().join(''));
  };

  const getOptionStyle = (label: string) => {
    const checked = selected.includes(label);
    const isAnswer = q.answer.includes(label);
    const base = 'w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center gap-3 text-left';
    if (!showResult) {
      return checked ? `${base} border-primary-500 bg-primary-50 cursor-pointer` : `${base} border-gray-200 hover:border-primary-300 hover:bg-gray-50 cursor-pointer`;
    }
    if (isAnswer) return `${base} border-green-500 bg-green-50`;
    if (checked && !isAnswer) return `${base} border-red-500 bg-red-50`;
    return `${base} border-gray-200 bg-gray-50 opacity-60`;
  };

  return (
    <div className="space-y-3">
      {q.options.map((opt) => {
        const checked = selected.includes(opt.label);
        const isAnswer = q.answer.includes(opt.label);
        return (
          <button key={opt.label} disabled={showResult} onClick={() => !showResult && toggle(opt.label)} className={getOptionStyle(opt.label)}>
            <span className={`w-8 h-8 flex items-center justify-center rounded-md border-2 flex-shrink-0 ${checked ? 'bg-primary-500 text-white border-primary-500' : 'border-gray-300 bg-white'}`}>
              {checked && <Check className="w-4 h-4" />}
            </span>
            <span className="font-medium flex-shrink-0">{opt.label}.</span>
            <span className="flex-1">{opt.value}</span>
            {showResult && isAnswer && <Check className="w-5 h-5 text-green-500 flex-shrink-0" />}
            {showResult && checked && !isAnswer && <X className="w-5 h-5 text-red-500 flex-shrink-0" />}
          </button>
        );
      })}
      <p className="text-xs text-gray-400 mt-2">多选题：可选择多个选项</p>
    </div>
  );
}

// ===== 判断题 =====
function TrueFalseUI({ q, selected, onSelect, showResult }: {
  q: TrueFalseQuestion;
  selected: string | null;
  onSelect: (v: UserAnswerValue) => void;
  showResult: boolean;
}) {
  const getOptionStyle = (value: string) => {
    const base = 'flex-1 p-6 rounded-lg border-2 transition-all duration-200 flex items-center justify-center gap-3 text-lg font-medium';
    const isSelected = selected === value;
    if (!showResult) {
      return isSelected ? `${base} border-primary-500 bg-primary-50 text-primary-700 cursor-pointer` : `${base} border-gray-200 hover:border-primary-300 hover:bg-gray-50 text-gray-700 cursor-pointer`;
    }
    if (value === q.answer) return `${base} border-green-500 bg-green-50 text-green-700`;
    if (isSelected && value !== q.answer) return `${base} border-red-500 bg-red-50 text-red-700`;
    return `${base} border-gray-200 bg-gray-50 text-gray-500 opacity-60`;
  };

  return (
    <div className="flex gap-4">
      {q.options.map((opt) => {
        const isSelected = selected === opt.value;
        const isAnswer = opt.value === q.answer;
        return (
          <button key={opt.value} disabled={showResult} onClick={() => !showResult && onSelect(opt.value)} className={getOptionStyle(opt.value)}>
            <span>{opt.value}</span>
            {showResult && isAnswer && <Check className="w-5 h-5 text-green-500" />}
            {showResult && isSelected && !isAnswer && <X className="w-5 h-5 text-red-500" />}
          </button>
        );
      })}
    </div>
  );
}

// ===== 填空题 =====
function FillBlankUI({ q, selected, onSelect, showResult }: {
  q: FillBlankQuestion;
  selected: string[];
  onSelect: (v: UserAnswerValue) => void;
  showResult: boolean;
}) {
  const handleChange = (i: number, val: string) => {
    const next = [...selected];
    next[i] = val;
    onSelect(next);
  };

  const isBlankCorrect = (i: number) => {
    if (!showResult) return false;
    const accepts = q.acceptableAnswers[i] || [];
    const mode = q.matchMode ?? 'loose';
    const normalize = (s: string) => {
      if (mode === 'exact') return s;
      if (mode === 'numeric') return String(Number(s));
      return s.trim().toLowerCase().replace(/\s+/g, '');
    };
    return accepts.some((a) => normalize(a) === normalize(selected[i] ?? ''));
  };

  return (
    <div className="space-y-3">
      {Array.from({ length: q.blanks }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="text-sm text-gray-500 flex-shrink-0">空 {i + 1}:</span>
          <input
            type="text"
            disabled={showResult}
            value={selected[i] ?? ''}
            onChange={(e) => handleChange(i, e.target.value)}
            className={`flex-1 px-4 py-2 border-2 rounded-lg focus:outline-none transition-colors ${
              showResult
                ? isBlankCorrect(i)
                  ? 'border-green-500 bg-green-50'
                  : 'border-red-500 bg-red-50'
                : 'border-gray-200 focus:border-primary-400'
            }`}
            placeholder="请输入答案"
          />
          {showResult && (
            <span className="text-xs text-gray-500 flex-shrink-0">
              答案：{(q.acceptableAnswers[i] || []).join(' / ')}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default QuestionCard;
