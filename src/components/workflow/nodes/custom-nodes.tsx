'use client';

import { memo, useState, useEffect, useRef } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { 
  Brain, MessageSquare, Binary, FileText, Database, FileUp, 
  Scissors, Search, MemoryStick, Clock, Globe, Calculator, 
  BookOpen, Code, Wrench, Braces, LayoutList, List, Link, 
  MessagesSquare, HelpCircle, GitBranch, Webhook, Calendar, 
  Play, MessageCircle, GitFork, Repeat, Route, GitMerge, 
  Timer, FileJson, FileType, Terminal, Hash, Mail, Table, 
  Notebook, Github, Zap, Shuffle, Plug, X
} from 'lucide-react';
import { WorkflowNodeData } from '@/types';
import { getNodeDefinition } from '../node-definitions';

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain, MessageSquare, Binary, FileText, Database, FileUp,
  Scissors, Search, MemoryStick, Clock, Globe, Calculator,
  BookOpen, Code, Wrench, Braces, LayoutList, List, Link,
  MessagesSquare, HelpCircle, GitBranch, Webhook, Calendar,
  Play, MessageCircle, GitFork, Repeat, Route, GitMerge,
  Timer, FileJson, FileType, Terminal, Hash, Mail, Table,
  Notebook, Github, Zap, Shuffle, Plug
};

// Context Menu Component
const NodeContextMenu = ({ 
  x, 
  y, 
  definition, 
  onClose 
}: { 
  x: number; 
  y: number; 
  definition: any; 
  onClose: () => void;
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    // Auto close after 5 seconds
    const timeout = setTimeout(onClose, 5000);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      clearTimeout(timeout);
    };
  }, [onClose]);

  return (
    <div
      ref={menuRef}
      className="fixed z-[9999] bg-white rounded-lg shadow-xl border border-gray-200 p-3 min-w-[250px]"
      style={{ left: x, top: y }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div 
            className="w-4 h-4 rounded"
            style={{ backgroundColor: definition.color }}
          />
          <span className="font-bold text-gray-800">{definition.label}</span>
        </div>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <X className="w-3 h-3" />
        </button>
      </div>

      {/* Inputs/Outputs Table */}
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-right py-1.5 text-gray-500 font-medium">النوع</th>
            <th className="text-right py-1.5 text-gray-500 font-medium">المنفذ</th>
            <th className="text-right py-1.5 text-gray-500 font-medium">الوصف</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: definition.inputs }).map((_, i) => (
            <tr key={`in-${i}`} className="border-b border-gray-50 hover:bg-gray-50">
              <td className="py-1.5">
                <span className="inline-flex items-center gap-1 text-blue-600">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  مدخل
                </span>
              </td>
              <td className="py-1.5 font-mono text-gray-700">in-{i}</td>
              <td className="py-1.5 text-gray-500">بيانات إدخال</td>
            </tr>
          ))}
          {Array.from({ length: definition.outputs }).map((_, i) => (
            <tr key={`out-${i}`} className="hover:bg-gray-50">
              <td className="py-1.5">
                <span className="inline-flex items-center gap-1 text-green-600">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  مخرج
                </span>
              </td>
              <td className="py-1.5 font-mono text-gray-700">out-{i}</td>
              <td className="py-1.5 text-gray-500">بيانات إخراج</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary */}
      <div className="mt-2 pt-2 border-t border-gray-100 flex justify-center gap-4">
        <div className="text-center">
          <div className="text-lg font-bold text-blue-600">{definition.inputs}</div>
          <div className="text-xs text-gray-500">مدخل</div>
        </div>
        <div className="w-px bg-gray-200"></div>
        <div className="text-center">
          <div className="text-lg font-bold text-green-600">{definition.outputs}</div>
          <div className="text-xs text-gray-500">مخرج</div>
        </div>
      </div>
    </div>
  );
};

// Base node component
const CustomNode = memo(({ data, type, selected }: NodeProps<WorkflowNodeData>) => {
  const definition = getNodeDefinition(type || '');
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  if (!definition) return null;

  const Icon = iconMap[definition.icon] || Brain;
  const color = definition.color;

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const closeContextMenu = () => {
    setContextMenu(null);
  };
  
  return (
    <>
      <div 
        className={`
          min-w-[180px] rounded-lg border-2 bg-white shadow-lg
          transition-all duration-200 cursor-pointer
          ${selected ? 'ring-2 ring-offset-2' : ''}
        `}
        style={{ 
          borderColor: color,
          boxShadow: selected ? `0 0 20px ${color}40` : undefined,
          ringColor: color
        }}
        onContextMenu={handleContextMenu}
      >
        {/* Header */}
        <div 
          className="flex items-center gap-2 px-3 py-2 rounded-t-md"
          style={{ backgroundColor: `${color}15` }}
        >
          <div 
            className="p-1.5 rounded-md"
            style={{ backgroundColor: color }}
          >
            <Icon className="w-4 h-4 text-white" />
          </div>
          <span className="font-medium text-sm text-gray-800">
            {definition.label}
          </span>
        </div>
        
        {/* Body */}
        <div className="px-3 py-2">
          <p className="text-xs text-gray-500 line-clamp-2">
            {definition.description}
          </p>
          {/* Quick IO indicators */}
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-100">
            <div className="flex items-center gap-1 text-xs">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <span className="text-gray-600">{definition.inputs} مدخل</span>
            </div>
            <div className="flex items-center gap-1 text-xs">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-gray-600">{definition.outputs} مخرج</span>
            </div>
          </div>
        </div>

        {/* Input Handles */}
        {Array.from({ length: definition.inputs }).map((_, i) => (
          <Handle
            key={`input-${i}`}
            type="target"
            position={Position.Left}
            id={`input-${i}`}
            className="!w-3 !h-3 !border-2"
            style={{ 
              top: `${((i + 1) / (definition.inputs + 1)) * 100}%`,
              backgroundColor: '#fff',
              borderColor: color
            }}
          />
        ))}

        {/* Output Handles */}
        {Array.from({ length: definition.outputs }).map((_, i) => (
          <Handle
            key={`output-${i}`}
            type="source"
            position={Position.Right}
            id={`output-${i}`}
            className="!w-3 !h-3 !border-2"
            style={{ 
              top: `${((i + 1) / (definition.outputs + 1)) * 100}%`,
              backgroundColor: '#fff',
              borderColor: color
            }}
          />
        ))}
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <NodeContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          definition={definition}
          onClose={closeContextMenu}
        />
      )}
    </>
  );
});

CustomNode.displayName = 'CustomNode';

// Export all custom nodes
export const nodeTypes = {
  'llm-provider': CustomNode,
  'chat-model': CustomNode,
  'embeddings': CustomNode,
  'prompt-template': CustomNode,
  'vector-store': CustomNode,
  'document-loader': CustomNode,
  'text-splitter': CustomNode,
  'retriever': CustomNode,
  'buffer-memory': CustomNode,
  'window-memory': CustomNode,
  'summary-memory': CustomNode,
  'web-search': CustomNode,
  'calculator': CustomNode,
  'http-request': CustomNode,
  'wikipedia': CustomNode,
  'code-interpreter': CustomNode,
  'custom-tool': CustomNode,
  'json-parser': CustomNode,
  'structured-output': CustomNode,
  'list-parser': CustomNode,
  'llm-chain': CustomNode,
  'conversation-chain': CustomNode,
  'retrieval-qa-chain': CustomNode,
  'sequential-chain': CustomNode,
  'webhook-trigger': CustomNode,
  'schedule-trigger': CustomNode,
  'manual-trigger': CustomNode,
  'chat-trigger': CustomNode,
  'condition': CustomNode,
  'loop': CustomNode,
  'switch': CustomNode,
  'merge': CustomNode,
  'delay': CustomNode,
  'json-transform': CustomNode,
  'template': CustomNode,
  'code-runner': CustomNode,
  'slack': CustomNode,
  'discord': CustomNode,
  'email': CustomNode,
  'google-sheets': CustomNode,
  'notion': CustomNode,
  'github': CustomNode,
};

export default CustomNode;
