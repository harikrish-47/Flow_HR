import React, { useEffect, useState } from 'react';
import { useWorkflowStore } from '../store/workflowStore';
import { fetchAutomations, MOCK_AUTOMATIONS } from '../api/mockApi';

export const ConfigPanel = () => {
  const { nodes, selectedNodeId, updateNodeData } = useWorkflowStore();
  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  
  const [automations, setAutomations] = useState<typeof MOCK_AUTOMATIONS>([]);

  useEffect(() => {
    fetchAutomations().then((data) => setAutomations(data as any));
  }, []);

  if (!selectedNode) {
    return (
      <aside className="config-panel">
        <div className="panel-header">
          <h2>Configuration</h2>
        </div>
        <div className="empty-state">
          Select a node on the canvas to configure it.
        </div>
      </aside>
    );
  }

  const { data, type } = selectedNode;

  const handleChange = (field: string, value: any) => {
    updateNodeData(selectedNode.id, { [field]: value });
  };

  const renderStartForm = () => (
    <>
      <div className="form-group">
        <label>Title</label>
        <input className="form-control" value={data.title || ''} onChange={(e) => handleChange('title', e.target.value)} />
      </div>
      <div className="form-group">
        <label>Metadata Key (Optional)</label>
        <input className="form-control" value={data.metadata || ''} onChange={(e) => handleChange('metadata', e.target.value)} placeholder="e.g. department_id" />
      </div>
    </>
  );

  const renderTaskForm = () => (
    <>
      <div className="form-group">
        <label>Title *</label>
        <input className="form-control" value={data.title || ''} onChange={(e) => handleChange('title', e.target.value)} required />
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea className="form-control" rows={3} value={data.description || ''} onChange={(e) => handleChange('description', e.target.value)} />
      </div>
      <div className="form-group">
        <label>Assignee</label>
        <input className="form-control" value={data.assignee || ''} onChange={(e) => handleChange('assignee', e.target.value)} placeholder="email or role" />
      </div>
      <div className="form-group">
        <label>Due Date</label>
        <input type="date" className="form-control" value={data.dueDate || ''} onChange={(e) => handleChange('dueDate', e.target.value)} />
      </div>
    </>
  );

  const renderApprovalForm = () => (
    <>
      <div className="form-group">
        <label>Title</label>
        <input className="form-control" value={data.title || ''} onChange={(e) => handleChange('title', e.target.value)} />
      </div>
      <div className="form-group">
        <label>Approver Role</label>
        <select className="form-control" value={data.approverRole || 'Manager'} onChange={(e) => handleChange('approverRole', e.target.value)}>
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
        </select>
      </div>
      <div className="form-group">
        <label>Auto-Approve Threshold (days)</label>
        <input type="number" className="form-control" value={data.autoApproveThreshold || 0} onChange={(e) => handleChange('autoApproveThreshold', parseInt(e.target.value) || 0)} />
      </div>
    </>
  );

  const renderAutomatedForm = () => {
    const selectedAction = automations.find(a => a.id === data.action);

    return (
      <>
        <div className="form-group">
          <label>Title</label>
          <input className="form-control" value={data.title || ''} onChange={(e) => handleChange('title', e.target.value)} />
        </div>
        <div className="form-group">
          <label>API Action</label>
          <select className="form-control" value={data.action || ''} onChange={(e) => handleChange('action', e.target.value)}>
            <option value="">Select Action...</option>
            {automations.map(a => (
              <option key={a.id} value={a.id}>{a.label}</option>
            ))}
          </select>
        </div>
        {selectedAction && selectedAction.params.map(param => (
          <div className="form-group" key={param}>
            <label>Param: {param}</label>
            <input 
              className="form-control" 
              value={data.actionParams?.[param] || ''} 
              onChange={(e) => handleChange('actionParams', { ...(data.actionParams || {}), [param]: e.target.value })} 
            />
          </div>
        ))}
      </>
    );
  };

  const renderEndForm = () => (
    <>
      <div className="form-group">
        <label>Title</label>
        <input className="form-control" value={data.title || ''} onChange={(e) => handleChange('title', e.target.value)} />
      </div>
      <div className="form-group">
        <label>End Message</label>
        <input className="form-control" value={data.endMessage || ''} onChange={(e) => handleChange('endMessage', e.target.value)} placeholder="e.g. Workflow completed successfully" />
      </div>
      <div className="form-group">
        <label className="form-checkbox-label">
          <input type="checkbox" className="form-checkbox" checked={data.summaryFlag || false} onChange={(e) => handleChange('summaryFlag', e.target.checked)} />
          Generate Summary
        </label>
      </div>
    </>
  );

  return (
    <aside className="config-panel">
      <div className="panel-header">
        <h2>{type.replace('Node', '')} Configuration</h2>
      </div>
      <div className="panel-content">
        {type === 'startNode' && renderStartForm()}
        {type === 'taskNode' && renderTaskForm()}
        {type === 'approvalNode' && renderApprovalForm()}
        {type === 'automatedNode' && renderAutomatedForm()}
        {type === 'endNode' && renderEndForm()}
      </div>
    </aside>
  );
};
