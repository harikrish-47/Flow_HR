import React, { useCallback, useRef } from 'react';
import ReactFlow, { Background, Controls, EdgeTypes, NodeTypes, ReactFlowInstance } from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore, AppNode } from '../store/workflowStore';
import { customNodeTypes } from './nodes/CustomNodes';

let id = 0;
const getId = () => `dndnode_${id++}`;

export const Canvas = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<ReactFlowInstance | null>(null);
  
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode, setSelectedNodeId } = useWorkflowStore();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      if (!reactFlowInstance || !reactFlowWrapper.current) return;

      const offset = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.project({
        x: event.clientX - offset.left - 75,
        y: event.clientY - offset.top - 25,
      });

      const newNode: AppNode = {
        id: getId(),
        type,
        position,
        data: { title: type.replace('Node', ' Step') },
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode]
  );

  return (
    <div className="canvas-container" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={customNodeTypes as any}
        onNodeClick={(e, node) => setSelectedNodeId(node.id)}
        onPaneClick={() => setSelectedNodeId(null)}
        fitView
      >
        <Background color="var(--border-color)" gap={24} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
};
