import { BookOpen, Cpu, Sigma, GraduationCap } from 'lucide-react';
import type { Subject, Chapter } from '@/types';
import { SUBJECT_LABELS, CHAPTER_LABELS, SUBJECT_CHAPTERS } from '@/types';

interface SubjectChapterNavProps {
  activeSubject: Subject | 'all';
  activeChapter: Chapter | 'all';
  onSubjectChange: (s: Subject | 'all') => void;
  onChapterChange: (c: Chapter | 'all') => void;
}

// 学科图标
const subjectIcons: Record<Subject | 'all', typeof BookOpen> = {
  all: BookOpen,
  cs: Cpu,
  math: Sigma,
  other: GraduationCap,
};

export function SubjectChapterNav({ activeSubject, activeChapter, onSubjectChange, onChapterChange }: SubjectChapterNavProps) {
  const subjects: (Subject | 'all')[] = ['all', 'cs', 'math', 'other'];

  // 仅在选中具体学科时显示章节层
  const showChapters = activeSubject !== 'all';
  const chapterList: Chapter[] = showChapters ? SUBJECT_CHAPTERS[activeSubject] : [];

  return (
    <div className="space-y-3">
      {/* 第一层：学科 Tab */}
      <div className="flex flex-wrap gap-2">
        {subjects.map((subj) => {
          const Icon = subjectIcons[subj];
          const isActive = activeSubject === subj;
          const label = subj === 'all' ? '全部学科' : SUBJECT_LABELS[subj];
          return (
            <button
              key={subj}
              onClick={() => onSubjectChange(subj)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          );
        })}
      </div>

      {/* 第二层：章节 Pill（仅具体学科时显示） */}
      {showChapters && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
          <button
            onClick={() => onChapterChange('all')}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              activeChapter === 'all'
                ? 'bg-accent-600 text-white shadow-sm'
                : 'bg-gray-50 text-gray-600 hover:bg-accent-50 hover:text-accent-700'
            }`}
          >
            全部章节
          </button>
          {chapterList.map((ch) => {
            const isActive = activeChapter === ch;
            return (
              <button
                key={ch}
                onClick={() => onChapterChange(ch)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-accent-600 text-white shadow-sm'
                    : 'bg-gray-50 text-gray-600 hover:bg-accent-50 hover:text-accent-700'
                }`}
              >
                {CHAPTER_LABELS[ch]}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SubjectChapterNav;
