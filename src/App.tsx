import { useState } from 'react';
import { FileQuestion, BookOpen } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { TestPage } from '@/pages/TestPage';
import { StudyPage } from '@/pages/StudyPage';

type Page = 'test' | 'study';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('test');

  return (
    <div className="min-h-screen">
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <FileQuestion className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">知识测试平台</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage('test')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === 'test'
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FileQuestion className="w-5 h-5" />
                在线测试
              </button>
              <button
                onClick={() => setCurrentPage('study')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === 'study'
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <BookOpen className="w-5 h-5" />
                学习笔记
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {currentPage === 'test' ? <TestPage /> : <StudyPage />}
      </main>
      <Analytics />
    </div>
  );
}

export default App;