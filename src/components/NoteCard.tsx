import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { StudyNote } from '@/types';
import { SUBJECT_LABELS, CHAPTER_LABELS } from '@/types';

interface NoteCardProps {
  note: StudyNote;
}

export function NoteCard({ note }: NoteCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-accent-600 bg-accent-50 px-2 py-1 rounded">
                {SUBJECT_LABELS[note.subject]}
              </span>
              <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded">
                {CHAPTER_LABELS[note.chapter]}
              </span>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {note.subcategory}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{note.title}</h3>
          </div>
          <div className="flex-shrink-0 ml-4">
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>
      </button>
      
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 pb-5">
          <div className="bg-gray-50 rounded-lg p-4 mb-4 space-y-2">
            {note.content.split('\n').filter(Boolean).map((line, i) => (
              <p key={i} className="text-gray-700 leading-relaxed">{line}</p>
            ))}
          </div>
          {note.examples && (
            <div className="bg-gray-900 rounded-lg p-4">
              <p className="text-xs font-medium text-gray-400 mb-2">示例代码：</p>
              <pre className="text-sm text-gray-300 overflow-x-auto whitespace-pre-wrap">
                {note.examples}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default NoteCard;