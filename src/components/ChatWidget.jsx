import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const knowledge = [
  {
    keys: ['project', 'docgen', 'clinical', 'document', 'csr'],
    answer: 'DocGenAI — a FastAPI platform for clinical trial protocol & CSR generation with AI-driven prompts, Jinja SQL dynamic queries, tenant isolation, and RBAC. Ask about "scale" for the data ingestion platform.'
  },
  {
    keys: ['scale', 'ingestion', 'airflow', 'pipeline', 'adapter', 'edc'],
    answer: 'SCALE — multi-source clinical data ingestion with adapters for Oracle Inform EDC, Veeva CTMS/EDC, REDCap Cloud, Medrio & IBM CD, orchestrated via Airflow DAGs, Dockerized, landing in S3/Redshift.'
  },
  {
    keys: ['ai', 'llm', 'ml', 'model', 'prompt'],
    answer: 'AI work centers on DocGenAI — LLM-powered clinical document generation (protocols & CSRs) inside a FastAPI platform, with prompt engineering for structured output, resilient LLM API handling, and integration with clinical data pipelines.'
  },
  {
    keys: ['skill', 'tech', 'stack', 'language', 'tool'],
    answer: 'Core: Python, SQL, FastAPI, REST, Jinja SQL. Data: Airflow, Pandas, PySpark, PostgreSQL, Redshift. Cloud/DevOps: AWS, Docker, Kafka, CI/CD, Grafana.'
  },
  {
    keys: ['experience', 'work', 'job', 'saama', 'year'],
    answer: '5+ years as a Software Engineer, currently at Saama Technologies building clinical data & AI platforms — FastAPI services, Airflow orchestration, and LLM-powered document generation.'
  },
  {
    keys: ['contact', 'email', 'hire', 'reach'],
    answer: 'You can reach Pooja via the Contact section below — the form there is the fastest way. I\'m a portfolio assistant, so I can\'t send messages myself!'
  },
  {
    keys: ['who', 'about', 'pooja', 'hello', 'hi', 'hey'],
    answer: 'Hi! I\'m the portfolio assistant for Pooja Joshi — Senior Software Engineer specializing in Python backends, FastAPI microservices, data pipelines, and applied AI systems.'
  }
];

const fallback = 'I can tell you about her projects (DocGenAI, SCALE), AI engineering work, tech stack, or experience. Try asking "what AI work has she done?"';

function getReply(input) {
  const q = input.toLowerCase();
  const match = knowledge.find((k) => k.keys.some((key) => q.includes(key)));
  return match ? match.answer : fallback;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! I'm Pooja's portfolio assistant. Ask me about her projects, AI work, skills, or experience." }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  const send = (text) => {
    const msg = (text ?? input).trim();
    if (!msg) return;
    setMessages((m) => [...m, { role: 'user', text: msg }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: getReply(msg) }]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  };

  const chips = ['AI work', 'Projects', 'Tech stack', 'Experience'];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[22rem] max-w-[calc(100vw-3rem)] h-[30rem] max-h-[70vh] bg-white dark:bg-darkcard border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-scale-in">
          <div className="px-4 py-3 bg-forest dark:bg-accent text-offwhite dark:text-charcoal flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-sm">
              <Bot className="w-4 h-4" /> Portfolio Assistant
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-forest dark:bg-accent text-offwhite dark:text-charcoal rounded-br-sm'
                    : 'bg-gray-100 dark:bg-gray-800 text-charcoal dark:text-offwhite rounded-bl-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-2xl rounded-bl-sm flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <div className="px-3 pb-2 flex gap-2 overflow-x-auto">
            {chips.map((c) => (
              <button
                key={c}
                onClick={() => send(c)}
                className="shrink-0 px-2.5 py-1 text-xs rounded-full border border-gray-300 dark:border-gray-600 hover:border-accent hover:text-accent transition-colors"
              >
                {c}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="p-3 border-t border-gray-200 dark:border-gray-700 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, AI, skills..."
              className="flex-1 px-3 py-2 text-sm rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
            />
            <button type="submit" aria-label="Send" className="p-2 rounded-lg bg-forest dark:bg-accent text-offwhite dark:text-charcoal hover:opacity-90 transition-opacity">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close assistant' : 'Open assistant'}
        className="w-14 h-14 rounded-full bg-forest dark:bg-accent text-offwhite dark:text-charcoal shadow-xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
}
