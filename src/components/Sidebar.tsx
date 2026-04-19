import React from 'react';
import { Play, CheckSquare, ShieldCheck, Zap, StopCircle } from 'lucide-react';

export const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="sidebar">
      <div className="panel-header">
        <h2>Node Library</h2>
      </div>
      <div className="panel-content">
        <div className="draggable-node" onDragStart={(e) => onDragStart(e, 'startNode')} draggable>
          <Play size={18} color="var(--success)" /> Start
        </div>
        <div className="draggable-node" onDragStart={(e) => onDragStart(e, 'taskNode')} draggable>
          <CheckSquare size={18} color="var(--accent-primary)" /> Task
        </div>
        <div className="draggable-node" onDragStart={(e) => onDragStart(e, 'approvalNode')} draggable>
          <ShieldCheck size={18} color="var(--accent-hover)" /> Approval
        </div>
        <div className="draggable-node" onDragStart={(e) => onDragStart(e, 'automatedNode')} draggable>
          <Zap size={18} color="var(--warning)" /> Automated Step
        </div>
        <div className="draggable-node" onDragStart={(e) => onDragStart(e, 'endNode')} draggable>
          <StopCircle size={18} color="var(--danger)" /> End
        </div>
      </div>
    </aside>
  );
};
