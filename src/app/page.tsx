'use client';

import { useState } from 'react';
import WorkflowCanvas from '@/components/workflow/workflow-canvas';
import NodePalette from '@/components/workflow/node-palette';
import NodeConfigPanel from '@/components/workflow/node-config-panel';
import Toolbar from '@/components/workflow/toolbar';
import { useWorkflowStore } from '@/stores/workflow-store';
import { MessageSquare, Send, Bot, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Dreamer Mode Component
function DreamerMode() {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    { role: 'assistant', content: 'مرحباً! أنا مساعدك في إنشاء سير العمل. صِف لي ما تريد أتمتته وسأساعدك في بنائه.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [
      ...prev,
      { role: 'user', content: input },
      { role: 'assistant', content: 'أفهم طلبك! سأقوم بإنشاء سير العمل المناسب لك...' }
    ]);
    setInput('');
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-indigo-50 to-purple-50">
      {/* Header */}
      <div className="p-6 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <Sparkles className="w-8 h-8 text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-800">Dreamer Mode</h1>
        </div>
        <p className="text-gray-600 max-w-lg mx-auto">
          صِف سير العمل الذي تريده باللغة الطبيعية، وسيقوم الذكاء الاصطناعي ببنائه لك تلقائياً
        </p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === 'user'
                    ? 'bg-indigo-600'
                    : 'bg-purple-600'
                }`}
              >
                {message.role === 'user' ? (
                  <MessageSquare className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>
              <div
                className={`p-4 rounded-2xl max-w-[80%] ${
                  message.role === 'user'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white shadow-lg'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-6 max-w-3xl mx-auto w-full">
        <div className="flex gap-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="صِف سير العمل الذي تريده..."
            className="flex-1 h-12 bg-white border-gray-200 rounded-xl"
          />
          <Button
            onClick={handleSend}
            className="h-12 px-6 bg-indigo-600 hover:bg-indigo-700 rounded-xl"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <div className="flex gap-2 mt-3 flex-wrap">
          {['روبوت محادثة', 'تحليل المستندات', 'إرسال إيميلات', 'تكامل مع Slack'].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInput(suggestion)}
              className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm text-gray-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Architect Mode Component
function ArchitectMode() {
  return (
    <div className="h-full flex">
      {/* Node Config Panel (Left) */}
      <NodeConfigPanel />
      
      {/* Canvas (Center) */}
      <div className="flex-1">
        <WorkflowCanvas />
      </div>
      
      {/* Node Palette (Right) */}
      <NodePalette />
    </div>
  );
}

// Main Page
export default function Home() {
  const { mode } = useWorkflowStore();

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Toolbar */}
      <Toolbar />
      
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {mode === 'dreamer' ? <DreamerMode /> : <ArchitectMode />}
      </div>
    </div>
  );
}
