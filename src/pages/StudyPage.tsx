import { useState, useMemo } from 'react';
import { Search, BookOpen, Cpu, Sigma, GraduationCap } from 'lucide-react';
import { NoteCard } from '@/components/NoteCard';
import { SubjectChapterNav } from '@/components/SubjectChapterNav';
import { studyNotes } from '@/data/studyNotes';
import type { Subject, Chapter } from '@/types';
import { SUBJECT_LABELS, SUBJECT_CHAPTERS } from '@/types';

// 学科统计卡的图标与配色
const SUBJECT_CARD_STYLE: Record<Subject, { Icon: typeof BookOpen; bg: string; text: string }> = {
  cs: { Icon: Cpu, bg: 'bg-blue-100', text: 'text-blue-600' },
  math: { Icon: Sigma, bg: 'bg-purple-100', text: 'text-purple-600' },
  other: { Icon: GraduationCap, bg: 'bg-emerald-100', text: 'text-emerald-600' },
};

export function StudyPage() {
  const [activeSubject, setActiveSubject] = useState<Subject | 'all'>('all');
  const [activeChapter, setActiveChapter] = useState<Chapter | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNotes = useMemo(() => {
    let notes = studyNotes;

    if (activeSubject !== 'all') {
      notes = notes.filter((note) => note.subject === activeSubject);
    }
    if (activeChapter !== 'all') {
      notes = notes.filter((note) => note.chapter === activeChapter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      notes = notes.filter(
        (note) =>
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query) ||
          note.subcategory.toLowerCase().includes(query)
      );
    }

    return notes;
  }, [activeSubject, activeChapter, searchQuery]);

  // 按学科分组的统计：all + 各学科数量
  const subjectStats = useMemo(() => {
    const map: Record<string, number> = { all: studyNotes.length };
    (Object.keys(SUBJECT_LABELS) as Subject[]).forEach((subj) => {
      map[subj] = studyNotes.filter((n) => n.subject === subj).length;
    });
    return map;
  }, []);

  const handleSubjectChange = (s: Subject | 'all') => {
    setActiveSubject(s);
    setActiveChapter('all');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">学习笔记</h1>
          <p className="text-gray-600">涵盖计算机、数学、其他学科的多领域知识点</p>
        </div>

        {/* 统计卡：1 张全部 + 3 张学科卡 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-md p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{subjectStats.all}</p>
              <p className="text-sm text-gray-500">全部知识点</p>
            </div>
          </div>
          {(Object.keys(SUBJECT_LABELS) as Subject[]).map((subj) => {
            const { Icon, bg, text } = SUBJECT_CARD_STYLE[subj];
            return (
              <div key={subj} className="bg-white rounded-xl shadow-md p-4 flex items-center gap-4">
                <div className={`w-12 h-12 ${bg} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${text}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{subjectStats[subj]}</p>
                  <p className="text-sm text-gray-500">{SUBJECT_LABELS[subj]}</p>
                  <p className="text-xs text-gray-400">{SUBJECT_CHAPTERS[subj].length} 个章节</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索知识点..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
          <div className="mt-4">
            <SubjectChapterNav
              activeSubject={activeSubject}
              activeChapter={activeChapter}
              onSubjectChange={handleSubjectChange}
              onChapterChange={setActiveChapter}
            />
          </div>
        </div>

        {filteredNotes.length > 0 ? (
          <div className="space-y-4">
            {filteredNotes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">未找到相关知识点</h3>
            <p className="text-gray-500">请尝试更换搜索关键词或选择其他分类</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudyPage;
