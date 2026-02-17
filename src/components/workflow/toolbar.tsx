'use client';

import { useState } from 'react';
import { Play, Save, Download, Upload, Undo, Redo, Trash2, Wand2, Settings, Bot, Sparkles, Zap } from 'lucide-react';
import { useWorkflowStore } from '@/stores/workflow-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function Toolbar() {
  const { 
    mode, 
    setMode, 
    workflowName, 
    setWorkflowName, 
    nodes, 
    edges,
    clearWorkflow,
    addNode 
  } = useWorkflowStore();

  const [aiDialogOpen, setAiDialogOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');

  const handleExport = () => {
    const workflow = {
      name: workflowName,
      nodes,
      edges,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${workflowName.replace(/\s+/g, '-').toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAiGenerate = () => {
    console.log('Generating workflow from:', aiPrompt);
    setAiDialogOpen(false);
    setAiPrompt('');
  };

  return (
    <>
      <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-800">NEXUS CORE</span>
          </div>

          {/* Mode Switcher */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setMode('dreamer')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-1 ${
                mode === 'dreamer'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Wand2 className="w-4 h-4" />
              Dreamer
            </button>
            <button
              onClick={() => setMode('architect')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-1 ${
                mode === 'architect'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Settings className="w-4 h-4" />
              Architect
            </button>
          </div>

          {/* Workflow Name */}
          <Input
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            className="w-48 bg-gray-50 border-gray-200"
          />
        </div>

        {/* Center Section */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" title="تراجع">
            <Undo className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" title="إعادة">
            <Redo className="w-4 h-4" />
          </Button>
          <div className="w-px h-6 bg-gray-200 mx-2" />
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setAiDialogOpen(true)}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0"
          >
            <Bot className="w-4 h-4 ml-1" />
            AI
          </Button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="w-4 h-4 ml-1" />
            تصدير
          </Button>
          <Button variant="outline" size="sm" onClick={clearWorkflow}>
            <Trash2 className="w-4 h-4 ml-1" />
            مسح
          </Button>
          <div className="w-px h-6 bg-gray-200 mx-2" />
          <Button className="bg-green-600 hover:bg-green-700">
            <Play className="w-4 h-4 ml-1" />
            تشغيل
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Save className="w-4 h-4 ml-1" />
            حفظ
          </Button>
        </div>
      </div>

      {/* AI Dialog */}
      <Dialog open={aiDialogOpen} onOpenChange={setAiDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-indigo-600" />
              مساعد الذكاء الاصطناعي
            </DialogTitle>
            <DialogDescription>
              صِف سير العمل الذي تريد إنشاءه باللغة الطبيعية
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="مثال: أريد إنشاء بوت محادثة يمكنه الإجابة على الأسئلة من قاعدة معرفة..."
              className="w-full h-32 p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex gap-2">
              <Button 
                className="flex-1 bg-indigo-600 hover:bg-indigo-700"
                onClick={handleAiGenerate}
              >
                <Sparkles className="w-4 h-4 ml-1" />
                إنشاء سير العمل
              </Button>
              <Button variant="outline" onClick={() => setAiDialogOpen(false)}>
                إلغاء
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
