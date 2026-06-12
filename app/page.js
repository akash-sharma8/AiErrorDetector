'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function Chat() {
  const [input, setInput] = useState('');

  const {messages,sendMessage,isLoading,} = useChat();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    sendMessage({ text: input });
    setInput('');
  };
  console.log(messages);

  return (
    <div className="flex flex-col w-full max-w-3xl mx-auto min-h-screen bg-slate-50 dark:bg-zinc-950">
      
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur">
        <div className="flex items-center gap-2 px-6 py-4">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />

          <h1 className="text-sm font-semibold tracking-wide uppercase text-slate-600 dark:text-zinc-400">
            AI Assistant
          </h1>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto px-6 py-8 space-y-8 pb-36">
        
        {/* Empty State */}
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-200 dark:bg-zinc-800 flex items-center justify-center mb-4">
              <svg
                className="w-7 h-7 text-slate-500 dark:text-zinc-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>

            <p className="text-slate-500 dark:text-zinc-500 text-sm">
              Start a conversation...
            </p>
          </div>
        )}

        {/* Chat Messages */}
        {messages.map((message) => {
          const isUser = message.role === 'user';

          return (
            <div
              key={message.id}
              className={`flex gap-3 ${
                isUser ? 'justify-end' : 'justify-start'
              }`}
            >
              
              {/* AI Avatar */}
              {!isUser && (
                <div className="flex-shrink-0 w-9 h-9 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-zinc-300">
                  AI
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`
                  max-w-[85%] md:max-w-[75%]
                  rounded-2xl px-5 py-4 text-sm leading-7 shadow-sm
                  ${
                    isUser
                      ? 'bg-indigo-500 text-white rounded-br-sm'
                      : 'bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 rounded-bl-sm'
                  }
                `}
              >
                {message.parts.map((part, index) => {
                  if (part.type !== 'text') return null;

                  return isUser ? (
                    <p key={index} className="whitespace-pre-wrap">
                      {part.text}
                    </p>
                  ) : (
                    <div
                      key={index}
                      className="
                        overflow-auto
                        prose prose-sm dark:prose-invert max-w-none
                        prose-p:leading-7
                        prose-pre:bg-zinc-950
                        prose-pre:text-zinc-100
                        prose-pre:p-4
                        prose-pre:rounded-xl
                        prose-code:text-indigo-400
                        prose-headings:text-slate-900
                        dark:prose-headings:text-white
                      "
                    >
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {part.text}
                      </ReactMarkdown>
                    </div>
                  );
                })}
              </div>

              {/* User Avatar */}
              {isUser && (
                <div className="flex-shrink-0 w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white">
                  U
                </div>
              )}
            </div>
          );
        })}

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-zinc-300">
              AI
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl px-4 py-3 flex items-center gap-2 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </main>

      {/* Input */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl px-6 pb-6 pt-4 bg-gradient-to-t from-slate-50 dark:from-zinc-950 to-transparent">
        
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 shadow-lg"
        >
          <input
            type="text"
            value={input}
            placeholder="Ask anything..."
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm text-slate-800 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500"
          />

          <button
            type="submit"
            disabled={!input.trim()}
            className="
              flex items-center justify-center
              w-10 h-10 rounded-xl
              bg-indigo-500 hover:bg-indigo-600
              disabled:opacity-40 disabled:cursor-not-allowed
              text-white transition-colors
            "
          >
            <svg
              className="w-4 h-4 rotate-90"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}