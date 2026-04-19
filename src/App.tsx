import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { ConfigPanel } from './components/ConfigPanel';
import { SandboxModal } from './components/SandboxModal';
import { Play, Moon, Sun, Users } from 'lucide-react';
import { useWorkflowStore } from './store/workflowStore';

function App() {
  const [showSandbox, setShowSandbox] = useState(false);
  const { theme, toggleTheme } = useWorkflowStore();

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="main-layout">
      <header className="app-header">
        <div className="logo-container">
          <div className="logo-icon">
            <Users size={20} />
          </div>
          <h1 className="app-name">
            <span className="flow">Flow</span>
            <span className="hr">HR</span>
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="btn-primary" style={{ width: 'auto' }} onClick={() => setShowSandbox(true)}>
            <Play size={16} /> Test Workflow
          </button>
        </div>
      </header>

      <div className="app-container">
        <Sidebar />
        <Canvas />
        <ConfigPanel />
      </div>

      {showSandbox && <SandboxModal onClose={() => setShowSandbox(false)} />}
    </div>
  );
}


export default App;
