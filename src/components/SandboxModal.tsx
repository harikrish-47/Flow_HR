import React, { useState } from 'react';
import { useWorkflowStore } from '../store/workflowStore';
import { simulateWorkflow } from '../api/mockApi';
import { Play, X } from 'lucide-react';

interface SandboxModalProps {
  onClose: () => void;
}

export const SandboxModal = ({ onClose }: SandboxModalProps) => {
  const { nodes, edges } = useWorkflowStore();
  const [logs, setLogs] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const handleSimulate = async () => {
    setIsRunning(true);
    setLogs([]);
    
    const workflowFile = { nodes, edges };
    const result: any = await simulateWorkflow(workflowFile);
    
    setLogs(result.logs || []);
    setIsRunning(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Sandbox Simulation</h2>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }} onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              This will serialize your current workflow and test the execution path to detect disconnected nodes, missing config, and logical cycles.
            </p>
          </div>
          <button className="btn-primary" onClick={handleSimulate} disabled={isRunning}>
            {isRunning ? 'Simulating...' : <><Play size={16} /> Run Simulation</>}
          </button>

          <div style={{ marginTop: '20px' }}>
            {logs.map((log, index) => (
              <div key={index} className={`log-item ${log.type}`}>
                {log.message}
              </div>
            ))}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};
