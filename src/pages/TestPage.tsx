import { useState, useMemo } from 'react';
import { Send, RotateCcw, Trophy, CheckCircle, XCircle } from 'lucide-react';
import { QuestionCard } from '@/components/QuestionCard';
import { ProgressBar } from '@/components/ProgressBar';
import { SubjectChapterNav } from '@/components/SubjectChapterNav';
import { questions } from '@/data/questions';
import type { Subject, Chapter } from '@/types';
import { isAnswerCorrect, isAnswered, type UserAnswerValue } from '@/utils/answerCheck';

export function TestPage() {
  const [activeSubject, setActiveSubject] = useState<Subject | 'all'>('all');
  const [activeChapter, setActiveChapter] = useState<Chapter | 'all'>('all');
  const [answers, setAnswers] = useState<Record<number, UserAnswerValue>>({});
  const [showResult, setShowResult] = useState(false);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (activeSubject !== 'all' && q.subject !== activeSubject) return false;
      if (activeChapter !== 'all' && q.chapter !== activeChapter) return false;
      return true;
    });
  }, [activeSubject, activeChapter]);

  const answeredCount = useMemo(() => {
    return filteredQuestions.filter((q) => isAnswered(answers[q.number] ?? null, q.questionType)).length;
  }, [answers, filteredQuestions]);

  const handleSelectAnswer = (questionNumber: number, answer: UserAnswerValue) => {
    setAnswers((prev) => ({ ...prev, [questionNumber]: answer }));
  };

  const handleSubjectChange = (s: Subject | 'all') => {
    setActiveSubject(s);
    setActiveChapter('all');
  };

  const handleSubmit = () => {
    if (answeredCount < filteredQuestions.length) {
      if (!window.confirm(`还有 ${filteredQuestions.length - answeredCount} 题未作答，确定提交吗？`)) {
        return;
      }
    }
    setShowResult(true);
  };

  const handleReset = () => {
    setAnswers({});
    setShowResult(false);
  };

  const stats = useMemo(() => {
    if (!showResult) return { correct: 0, wrong: 0, score: 0 };

    let correct = 0;
    filteredQuestions.forEach((q) => {
      if (isAnswerCorrect(q, answers[q.number] ?? null)) {
        correct++;
      }
    });

    const wrong = filteredQuestions.length - correct;
    const score = Math.round((correct / filteredQuestions.length) * 100);

    return { correct, wrong, score };
  }, [showResult, answers, filteredQuestions]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">知识测试平台</h1>
          <p className="text-gray-600">涵盖 HTTP、爬虫、NLP、NumPy、Pandas、可视化、Python基础、数学、统计学等多领域，共 {questions.length} 道题，当前筛选 {filteredQuestions.length} 道</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <SubjectChapterNav
            activeSubject={activeSubject}
            activeChapter={activeChapter}
            onSubjectChange={handleSubjectChange}
            onChapterChange={setActiveChapter}
          />
        </div>

        {showResult && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mb-2">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{stats.score}</p>
                  <p className="text-sm text-gray-500">得分</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-2">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <p className="text-2xl font-bold text-green-600">{stats.correct}</p>
                  <p className="text-sm text-gray-500">正确</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-2">
                    <XCircle className="w-8 h-8 text-red-500" />
                  </div>
                  <p className="text-2xl font-bold text-red-600">{stats.wrong}</p>
                  <p className="text-sm text-gray-500">错误</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                重新测试
              </button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <ProgressBar current={answeredCount} total={filteredQuestions.length} />
        </div>

        <div className="space-y-6">
          {filteredQuestions.map((question) => (
            <QuestionCard
              key={question.number}
              question={question}
              selectedAnswer={answers[question.number] ?? null}
              onSelect={(answer) => handleSelectAnswer(question.number, answer)}
              showResult={showResult}
            />
          ))}
        </div>

        {!showResult && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4 shadow-lg">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <div className="text-sm text-gray-600">
                已作答 {answeredCount} / {filteredQuestions.length} 题
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 text-gray-600 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  重置答案
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  提交答案
                </button>
              </div>
            </div>
          </div>
        )}

        {!showResult && <div className="h-20" />}
      </div>
    </div>
  );
}

export default TestPage;
