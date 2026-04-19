import { create } from 'zustand';
import {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
  addEdge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
} from 'reactflow';

export type FlowNodeData = {
  title?: string;
  // start
  metadata?: string;
  // task
  description?: string;
  assignee?: string;
  dueDate?: string;
  // approval
  approverRole?: string;
  autoApproveThreshold?: number;
  // auto
  action?: string;
  actionParams?: Record<string, string>;
  // end
  endMessage?: string;
  summaryFlag?: boolean;
};

export type AppNode = Node<FlowNodeData>;

interface WorkflowState {
  nodes: AppNode[];
  edges: Edge[];
  selectedNodeId: string | null;
  theme: 'dark' | 'light';
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addNode: (node: AppNode) => void;
  updateNodeData: (id: string, data: Partial<FlowNodeData>) => void;
  setSelectedNodeId: (id: string | null) => void;
  toggleTheme: () => void;
}

const initialNodes: AppNode[] = [
  {
    id: 'start-1',
    type: 'startNode',
    position: { x: 250, y: 100 },
    data: { title: 'Employee Onboarding' },
  },
];

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: initialNodes,
  edges: [],
  selectedNodeId: null,
  theme: (localStorage.getItem('theme') as 'dark' | 'light') || 'dark',

  toggleTheme: () => {
    const newTheme = get().theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    set({ theme: newTheme });
  },

  onNodesChange: (changes: NodeChange[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
    // Check if selected node is deleted
    const selId = get().selectedNodeId;
    if (selId && !get().nodes.find(n => n.id === selId)) {
      set({ selectedNodeId: null });
    }
  },

  onEdgesChange: (changes: EdgeChange[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection: Connection) => {
    set({
      edges: addEdge(connection, get().edges),
    });
  },

  addNode: (node: AppNode) => {
    set({
      nodes: [...get().nodes, node],
    });
  },

  updateNodeData: (id: string, data: Partial<FlowNodeData>) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === id) {
          return { ...node, data: { ...node.data, ...data } };
        }
        return node;
      }),
    });
  },

  setSelectedNodeId: (id: string | null) => {
    set({ selectedNodeId: id });
  },
}));
