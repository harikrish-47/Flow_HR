import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Play, CheckSquare, ShieldCheck, Zap, StopCircle } from 'lucide-react';
import { FlowNodeData } from '../../store/workflowStore';

const NodeWrapper = ({ title, icon: Icon, type, children, selected }: any) => {
  return (
    <div className={`custom-node node-${type} ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <Icon size={16} />
        <span className="node-title">{title}</span>
      </div>
      {children}
    </div>
  );
};

export const StartNode = ({ data, selected }: NodeProps<FlowNodeData>) => {
  return (
    <NodeWrapper title={data.title || 'Start Node'} icon={Play} type="start" selected={selected}>
      <Handle type="source" position={Position.Right} className="custom-handle" />
    </NodeWrapper>
  );
};

export const TaskNode = ({ data, selected }: NodeProps<FlowNodeData>) => {
  return (
    <NodeWrapper title={data.title || 'Task Node'} icon={CheckSquare} type="task" selected={selected}>
      <Handle type="target" position={Position.Left} className="custom-handle" />
      <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
        Assignee: {data.assignee || 'Unassigned'}
      </div>
      <Handle type="source" position={Position.Right} className="custom-handle" />
    </NodeWrapper>
  );
};

export const ApprovalNode = ({ data, selected }: NodeProps<FlowNodeData>) => {
  return (
    <NodeWrapper title={data.title || 'Approval Node'} icon={ShieldCheck} type="approval" selected={selected}>
      <Handle type="target" position={Position.Left} className="custom-handle" />
      <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
        Role: {data.approverRole || 'Manager'}
      </div>
      <Handle type="source" position={Position.Right} className="custom-handle" />
    </NodeWrapper>
  );
};

export const AutomatedNode = ({ data, selected }: NodeProps<FlowNodeData>) => {
  return (
    <NodeWrapper title={data.title || 'Automated Step'} icon={Zap} type="auto" selected={selected}>
      <Handle type="target" position={Position.Left} className="custom-handle" />
      <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
        Action: {data.action || 'None selected'}
      </div>
      <Handle type="source" position={Position.Right} className="custom-handle" />
    </NodeWrapper>
  );
};

export const EndNode = ({ data, selected }: NodeProps<FlowNodeData>) => {
  return (
    <NodeWrapper title={data.title || 'End Node'} icon={StopCircle} type="end" selected={selected}>
      <Handle type="target" position={Position.Left} className="custom-handle" />
    </NodeWrapper>
  );
};

export const customNodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedNode: AutomatedNode,
  endNode: EndNode,
};
