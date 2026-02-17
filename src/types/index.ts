import { Node, Edge } from '@xyflow/react';

// Node Categories
export type NodeCategory = 
  | 'ai'
  | 'rag'
  | 'memory'
  | 'tools'
  | 'parsers'
  | 'chains'
  | 'triggers'
  | 'logic'
  | 'transform'
  | 'integrations';

// Base Node Data
export interface BaseNodeData {
  label: string;
  category: NodeCategory;
  description: string;
  icon?: string;
  color?: string;
  config: Record<string, unknown>;
}

// AI Nodes
export interface LLMProviderNodeData extends BaseNodeData {
  category: 'ai';
  provider: 'openai' | 'anthropic' | 'google' | 'azure' | 'ollama';
  apiKey?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface EmbeddingsNodeData extends BaseNodeData {
  category: 'ai';
  provider: 'openai' | 'cohere' | 'huggingface';
  model?: string;
}

export interface PromptTemplateNodeData extends BaseNodeData {
  category: 'ai';
  template: string;
  variables: string[];
}

// RAG Nodes
export interface VectorStoreNodeData extends BaseNodeData {
  category: 'rag';
  provider: 'pinecone' | 'weaviate' | 'chroma' | 'qdrant' | 'pgvector' | 'memory';
  indexName?: string;
  namespace?: string;
}

export interface DocumentLoaderNodeData extends BaseNodeData {
  category: 'rag';
  loaderType: 'pdf' | 'csv' | 'text' | 'json' | 'web' | 'notion' | 'confluence';
  source?: string;
}

export interface TextSplitterNodeData extends BaseNodeData {
  category: 'rag';
  splitterType: 'recursive' | 'token' | 'code' | 'markdown';
  chunkSize?: number;
  chunkOverlap?: number;
}

export interface RetrieverNodeData extends BaseNodeData {
  category: 'rag';
  retrieverType: 'vector' | 'multi-query' | 'contextual';
  topK?: number;
}

// Memory Nodes
export interface MemoryNodeData extends BaseNodeData {
  category: 'memory';
  memoryType: 'buffer' | 'window' | 'summary' | 'vector';
  maxTokens?: number;
  windowSize?: number;
}

// Tools Nodes
export interface ToolNodeData extends BaseNodeData {
  category: 'tools';
  toolType: 'web-search' | 'calculator' | 'http' | 'wikipedia' | 'code' | 'custom';
  config?: Record<string, unknown>;
}

// Output Parser Nodes
export interface ParserNodeData extends BaseNodeData {
  category: 'parsers';
  parserType: 'json' | 'structured' | 'list' | 'datetime';
  schema?: Record<string, unknown>;
}

// Chain Nodes
export interface ChainNodeData extends BaseNodeData {
  category: 'chains';
  chainType: 'llm' | 'conversation' | 'retrieval-qa' | 'sequential';
}

// Trigger Nodes
export interface TriggerNodeData extends BaseNodeData {
  category: 'triggers';
  triggerType: 'webhook' | 'schedule' | 'manual' | 'chat';
  webhookPath?: string;
  schedule?: string;
}

// Logic Nodes
export interface LogicNodeData extends BaseNodeData {
  category: 'logic';
  logicType: 'condition' | 'loop' | 'switch' | 'merge' | 'delay';
  condition?: string;
  delayMs?: number;
}

// Transform Nodes
export interface TransformNodeData extends BaseNodeData {
  category: 'transform';
  transformType: 'json' | 'template' | 'code';
  language?: 'javascript' | 'python';
  code?: string;
}

// Integration Nodes
export interface IntegrationNodeData extends BaseNodeData {
  category: 'integrations';
  service: 'slack' | 'discord' | 'email' | 'sheets' | 'notion' | 'github';
  config?: Record<string, unknown>;
}

// Union type for all node data
export type WorkflowNodeData = 
  | LLMProviderNodeData
  | EmbeddingsNodeData
  | PromptTemplateNodeData
  | VectorStoreNodeData
  | DocumentLoaderNodeData
  | TextSplitterNodeData
  | RetrieverNodeData
  | MemoryNodeData
  | ToolNodeData
  | ParserNodeData
  | ChainNodeData
  | TriggerNodeData
  | LogicNodeData
  | TransformNodeData
  | IntegrationNodeData
  | BaseNodeData;

// Workflow types
export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: Date;
  updatedAt: Date;
}

// Node Definition for Palette
export interface NodeDefinition {
  type: string;
  label: string;
  category: NodeCategory;
  description: string;
  icon: string;
  color: string;
  defaultData: Partial<WorkflowNodeData>;
  inputs: number;
  outputs: number;
}

// App Mode
export type AppMode = 'dreamer' | 'architect';

// Store State
export interface WorkflowState {
  mode: AppMode;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNode: string | null;
  workflowName: string;
  
  // Actions
  setMode: (mode: AppMode) => void;
  addNode: (node: WorkflowNode) => void;
  updateNode: (id: string, data: Partial<WorkflowNodeData>) => void;
  removeNode: (id: string) => void;
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: WorkflowEdge[]) => void;
  setSelectedNode: (id: string | null) => void;
  setWorkflowName: (name: string) => void;
  clearWorkflow: () => void;
}
