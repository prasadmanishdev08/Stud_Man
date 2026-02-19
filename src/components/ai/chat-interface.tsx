'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GlassCard } from '@/components/ui/glass-card';
import { MessageCircle, X, Send, Sparkles, User, Bot, Maximize2, Minimize2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type Message = {
    id: string;
    role: 'user' | 'assistant';
    content: string;
};

// Markdown Styles
const MarkdownComponents = {
    // Style tables
    table: ({node, ...props}: any) => (
        <div className="overflow-x-auto my-2 rounded-lg border border-white/10">
            <table className="w-full text-sm text-left border-collapse" {...props} />
        </div>
    ),
    thead: ({node, ...props}: any) => (
        <thead className="bg-white/10 text-white font-bold" {...props} />
    ),
    th: ({node, ...props}: any) => (
        <th className="px-4 py-2 border-b border-white/10" {...props} />
    ),
    td: ({node, ...props}: any) => (
        <td className="px-4 py-2 border-b border-white/5" {...props} />
    ),
    // Style lists
    ul: ({node, ...props}: any) => (
        <ul className="list-disc pl-5 my-2 space-y-1" {...props} />
    ),
    ol: ({node, ...props}: any) => (
        <ol className="list-decimal pl-5 my-2 space-y-1" {...props} />
    ),
    // Style headings
    h1: ({node, ...props}: any) => (
        <h1 className="text-xl font-bold my-3 text-electric-blue" {...props} />
    ),
    h2: ({node, ...props}: any) => (
        <h2 className="text-lg font-bold my-2 text-white" {...props} />
    ),
    h3: ({node, ...props}: any) => (
        <h3 className="text-md font-bold my-2 text-white" {...props} />
    ),
    // Style links
    a: ({node, ...props}: any) => (
        <a className="text-electric-blue hover:underline" target="_blank" rel="noopener noreferrer" {...props} />
    ),
    // Style strong/bold
    strong: ({node, ...props}: any) => (
        <strong className="text-white font-semibold" {...props} />
    ),
};

export function ChatInterface() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  async function handleSend(e?: React.FormEvent) {
      if (e) e.preventDefault();
      if (!inputValue.trim() || isLoading) return;

      const userText = inputValue;
      setInputValue('');
      
      const userMsg: Message = { id: Date.now().toString(), role: 'user', content: userText };
      setMessages(prev => [...prev, userMsg]);
      setIsLoading(true);

      try {
          const response = await fetch('/api/chat', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ messages: [...messages, userMsg] })
          });

          if (!response.ok) {
              const errorData = await response.json();
              throw new Error(errorData.text || `Server Error: ${response.status}`);
          }

          const data = await response.json();
          const assistantMsgId = (Date.now() + 1).toString();
          
          setMessages(prev => [...prev, { id: assistantMsgId, role: 'assistant', content: data.text }]);
          
      } catch (error: any) {
          console.error("Chat error:", error);
          setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: `Error: ${error.message}` }]);
      } finally {
          setIsLoading(false);
      }
  }

  return (
    <>
      {/* Trigger Button */}
      <motion.div 
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "h-14 w-14 rounded-full shadow-2xl transition-all duration-300",
            isOpen ? "bg-red-500 hover:bg-red-600" : "bg-electric-blue hover:bg-electric-blue/80"
          )}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
                width: isExpanded ? '95vw' : '400px', // Responsive Width
                height: isExpanded ? '90vh' : '600px',
                right: isExpanded ? '2.5vw' : '1.5rem', // Center if expanded
                bottom: isExpanded ? '5vh' : '6rem'
            }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={cn(
                "fixed z-50 flex flex-col transition-all duration-300",
                !isExpanded && "w-[90vw] md:w-[400px] max-h-[80vh] right-6 bottom-24" // Fallback classes
            )}
            style={{ 
                // Explicit overrides for Framer Motion animation consistency
                width: isExpanded ? '95vw' : undefined,
                height: isExpanded ? '90vh' : undefined,
                right: isExpanded ? '2.5vw' : undefined,
                bottom: isExpanded ? '5vh' : undefined
            }}
          >
            <div className="flex-1 flex flex-col overflow-hidden border border-white/10 rounded-2xl shadow-2xl bg-zinc-950">
              {/* Header */}
              <div className="p-4 border-b border-white/10 bg-zinc-950 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-electric-blue/20 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-electric-blue" />
                    </div>
                    <div>
                        <h3 className="font-bold text-white font-funky">StudMan AI</h3>
                        <p className="text-xs text-green-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                            Online & Context Aware
                        </p>
                    </div>
                </div>
                
                {/* Resize Toggle */}
                <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-muted-foreground hover:text-white hover:bg-white/10"
                >
                    {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </Button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950" ref={scrollRef}>
                {messages.length === 0 && (
                    <div className="text-center text-muted-foreground text-sm mt-20 px-8">
                        <Sparkles className="w-8 h-8 mx-auto mb-3 text-electric-blue opacity-50" />
                        <p>I know your grades, tasks, and goals.</p>
                        <p className="mt-2 text-xs">Ask me: "What should I focus on?"</p>
                    </div>
                )}
                {messages.map(m => (
                  <div
                    key={m.id}
                    className={cn(
                      "flex gap-3 text-sm",
                      m.role === 'user' ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                        m.role === 'user' ? "bg-white/10" : "bg-zinc-800"
                    )}>
                        {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-electric-blue" />}
                    </div>
                    <div
                      className={cn(
                        "rounded-2xl px-4 py-2 max-w-[80%]",
                        m.role === 'user'
                          ? "bg-electric-blue text-white rounded-tr-sm"
                          : "bg-zinc-800 text-gray-100 rounded-tl-sm border border-white/10"
                      )}
                    >
                      {m.role === 'user' ? (
                          m.content
                      ) : (
                          <div className="prose prose-invert prose-sm max-w-none">
                              <ReactMarkdown remarkPlugins={[remarkGfm]} components={MarkdownComponents}>
                                  {m.content}
                              </ReactMarkdown>
                          </div>
                      )}
                    </div>
                  </div>
                ))}
                {isLoading && (
                    <div className="flex gap-2 items-center text-xs text-muted-foreground ml-11">
                        <div className="w-1.5 h-1.5 bg-electric-blue rounded-full animate-bounce" />
                        <div className="w-1.5 h-1.5 bg-electric-blue rounded-full animate-bounce [animation-delay:0.1s]" />
                        <div className="w-1.5 h-1.5 bg-electric-blue rounded-full animate-bounce [animation-delay:0.2s]" />
                    </div>
                )}
              </div>

              {/* Input */}
              <form 
                onSubmit={handleSend}
                className="p-4 border-t border-white/10 bg-white/5"
              >
                <div className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask your mentor..."
                    className="bg-black/20 border-white/10 focus-visible:ring-electric-blue"
                  />
                  <Button type="submit" size="icon" className="bg-electric-blue hover:bg-electric-blue/80 shrink-0" disabled={isLoading}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
