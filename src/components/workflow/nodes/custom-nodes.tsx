'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { 
  Brain, MessageSquare, Binary, FileText, Database, FileUp, 
  Scissors, Search, MemoryStick, Clock, Globe, Calculator, 
  BookOpen, Code, Wrench, Braces, LayoutList, List, Link, 
  MessagesSquare, HelpCircle, GitBranch, Webhook, Calendar, 
  Play, MessageCircle, GitFork, Repeat, Route, GitMerge, 
  Timer, FileJson, FileType, Terminal, Hash, Mail, Table, 
  Notebook, Github, Zap, Shuffle, Plug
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

// Base node component
const CustomNode = memo(({ data, type, selected }: NodeProps<WorkflowNodeData>) => {
  const definition = getNodeDefinition(type || '');
  if (!definition) return null;

  const Icon = iconMap[definition.icon] || Brain;
  const color = definition.color;
  
  return (
    <div 
      className={`
        min-w-[180px] rounded-lg border-2 bg-white shadow-lg
        transition-all duration-200
        ${selected ? 'ring-2 ring-offset-2' : ''}
      `}
      style={{ 
        borderColor: color,
        boxShadow: selected ? `0 0 20px ${color}40` : undefined,
        ringColor: color
      }}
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
