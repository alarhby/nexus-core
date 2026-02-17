import { create } from 'zustand';
import { WorkflowState, WorkflowNode } from '@/types';

export const useWorkflowStore = create<WorkflowState>((set) => ({
  mode: 'architect',
  nodes: [],
  edges: [],
  selectedNode: null,
  workflowName: 'سير عمل جديد',

  setMode: (mode) => set({ mode }),

  addNode: (node) => set((state) => ({
    nodes: [...state.nodes, node]
  })),

  updateNode: (id, data) => set((state) => ({
    nodes: state.nodes.map((node) =>
      node.id === id
        ? { ...node, data: { ...node.data, ...data } }
        : node
    )
  })),

  removeNode: (id) => set((state) => ({
    nodes: state.nodes.filter((node: WorkflowNode) => node.id !== id),
    edges: state.edges.filter(
      (edge) => edge.source !== id && edge.target !== id
    ),
    selectedNode: state.selectedNode === id ? null : state.selectedNode
  })),

  setNodes: (nodes) => set({ nodes }),

  setEdges: (edges) => set({ edges }),

  setSelectedNode: (id) => set({ selectedNode: id }),

  setWorkflowName: (name) => set({ workflowName: name }),

  clearWorkflow: () => set({
    nodes: [],
    edges: [],
    selectedNode: null,
    workflowName: 'سير عمل جديد'
  })
}));
