import React, { useState, useEffect } from 'react';
import { BookOpen, FileCode, Check, Copy } from 'lucide-react';

const DOC_FILES = [
  { id: 'README', label: 'README.md', desc: 'Project Overview & Features' },
  { id: 'ARCHITECTURE', label: 'ARCHITECTURE.md', desc: '5-Stage Pipeline Architecture' },
  { id: 'DATASET', label: 'DATASET.md', desc: 'Corpus Schema & Structure' },
  { id: 'MODEL', label: 'MODEL.md', desc: 'Mathematical Feature Formulas' },
  { id: 'TESTING', label: 'TESTING.md', desc: 'Evaluation Metrics & Harness' },
  { id: 'LIMITATIONS', label: 'LIMITATIONS.md', desc: 'Bias Analysis & Limitations' },
];

export const DocumentationViewer: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState('README');
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    fetchDoc(activeDoc);
  }, [activeDoc]);

  const fetchDoc = async (docName: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/docs/${docName}`);
      if (res.ok) {
        const data = await res.json();
        setContent(data.content || 'Document content unavailable');
      } else {
        setContent('# Document Unavailable\nUnable to fetch document from server.');
      }
    } catch (err) {
      setContent('# Error Loading Document\nPlease try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              System Documentation Hub
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Complete technical specifications, algorithmic formulas, dataset structure, and testing logs
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied Markdown!' : 'Copy Markdown'}</span>
        </button>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar doc selector */}
        <div className="space-y-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 shadow-xs h-fit">
          {DOC_FILES.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setActiveDoc(doc.id)}
              className={`w-full text-left p-3 rounded-xl transition flex items-center space-x-3 ${
                activeDoc === doc.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <FileCode className={`w-4 h-4 ${activeDoc === doc.id ? 'text-white' : 'text-indigo-500'}`} />
              <div>
                <div className="text-xs font-bold font-mono">{doc.label}</div>
                <div className={`text-[10px] ${activeDoc === doc.id ? 'text-indigo-100' : 'text-slate-400'}`}>
                  {doc.desc}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Content Viewer */}
        <div className="md:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs min-h-[400px]">
          {loading ? (
            <div className="flex items-center justify-center h-64 text-slate-400 text-sm">
              <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mr-2" />
              Loading documentation...
            </div>
          ) : (
            <div className="prose dark:prose-invert max-w-none font-sans text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-mono bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-x-auto text-slate-800 dark:text-slate-200">
              {content}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
