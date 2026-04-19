export const MOCK_AUTOMATIONS = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'slack_msg', label: 'Slack Message', params: ['channel', 'message'] },
];

export const fetchAutomations = async () => {
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_AUTOMATIONS), 500));
};

export const simulateWorkflow = async (workflow: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const logs = [];
      const nodes = workflow.nodes || [];
      const edges = workflow.edges || [];

      // Find start node
      const startNode = nodes.find((n: any) => n.type === 'startNode');
      if (!startNode) {
        logs.push({ type: 'error', message: 'Workflow simulation failed: No Start Node found.' });
        return resolve({ success: false, logs });
      }

      logs.push({ type: 'info', message: 'Workflow Started successfully.' });

      // Traverse from start node (simple traversal simulation)
      let currentNode = startNode;
      const visited = new Set();
      
      while (currentNode) {
        visited.add(currentNode.id);
        if (currentNode.type !== 'startNode') {
          logs.push({ 
            type: 'success', 
            message: `Executed Step: ${currentNode.data?.title || currentNode.type}` 
          });
        }
        
        if (currentNode.type === 'endNode') {
          logs.push({ type: 'info', message: `Workflow Completed. Message: ${currentNode.data?.endMessage || 'None'}` });
          break;
        }

        // find next edge
        const nextEdge = edges.find((e: any) => e.source === currentNode.id);
        if (!nextEdge) {
          if (currentNode.type !== 'endNode') {
            logs.push({ type: 'error', message: `Workflow halted: Node "${currentNode.data?.title || currentNode.id}" is disconnected.` });
          }
          break;
        }
        
        currentNode = nodes.find((n: any) => n.id === nextEdge.target);
        if (visited.has(currentNode?.id)) {
          logs.push({ type: 'error', message: 'Simulation error: Cycle detected.' });
          break;
        }
      }

      resolve({ success: true, logs });
    }, 1000);
  });
};
