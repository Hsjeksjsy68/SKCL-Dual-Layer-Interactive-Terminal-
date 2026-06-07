import { useState } from 'react';
import { encodeToSKCL, decodeFromSKCL } from '../lib/skcl';
import { ArrowRightLeft, KeyRound, Type, Copy, Check } from 'lucide-react';

export function Translator() {
  const [text, setText] = useState('');
  const [skcl, setSkcl] = useState('');
  const [copiedText, setCopiedText] = useState(false);
  const [copiedSkcl, setCopiedSkcl] = useState(false);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    setSkcl(encodeToSKCL(val));
  };

  const handleSkclChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setSkcl(val);
    setText(decodeFromSKCL(val));
  };

  const copyToClipboard = (type: 'text' | 'skcl') => {
    if (type === 'text') {
      navigator.clipboard.writeText(text);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } else {
      navigator.clipboard.writeText(skcl);
      setCopiedSkcl(true);
      setTimeout(() => setCopiedSkcl(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        <div className="flex flex-col space-y-3 relative">
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              <Type className="w-4 h-4" />
              <span>Plain Text</span>
            </label>
            <button 
              onClick={() => copyToClipboard('text')}
              className="flex items-center space-x-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors bg-white hover:bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 dark:hover:bg-gray-800 px-2.5 py-1.5 rounded-md shadow-sm"
            >
              {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedText ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <textarea
            value={text}
            onChange={handleTextChange}
            className="w-full h-80 p-5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none resize-none text-gray-900 dark:text-gray-100 font-sans text-lg leading-relaxed shadow-sm dark:shadow-inner transition-colors placeholder:text-gray-400 dark:placeholder:text-gray-700"
            placeholder="Enter message to encrypt..."
            spellCheck={false}
          />
        </div>

        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mt-4 items-center justify-center w-12 h-12 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-full z-10 shadow-md dark:shadow-xl transition-colors">
          <ArrowRightLeft className="w-5 h-5 text-gray-400 dark:text-gray-500" />
        </div>

        <div className="flex flex-col space-y-3 relative">
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-sm font-medium text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
              <KeyRound className="w-4 h-4" />
              <span>SKCL Cipher</span>
            </label>
            <button 
              onClick={() => copyToClipboard('skcl')}
              className="flex items-center space-x-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors bg-white hover:bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 dark:hover:bg-gray-800 px-2.5 py-1.5 rounded-md shadow-sm"
            >
              {copiedSkcl ? <Check className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSkcl ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <textarea
            value={skcl}
            onChange={handleSkclChange}
            className="w-full h-80 p-5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none resize-none text-cyan-800 dark:text-cyan-50 font-mono text-lg leading-relaxed shadow-sm dark:shadow-inner transition-colors placeholder:text-gray-400 dark:placeholder:text-gray-700 break-all"
            placeholder="Enter SKCL cipher to decrypt..."
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
