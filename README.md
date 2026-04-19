# FlowHR – High-Fidelity Workflow Designer

> **Project Mission**: To provide a seamless, visual orchestration layer for HR teams to automate complex onboarding and approval processes.

FlowHR is a modern, reactive workflow designer built for speed and precision. It leverages **React Flow** for its infinite canvas and **Zustand** for high-performance state management, ensuring a smooth experience even as workflow complexity scales.

![FlowHR Dashboard](file:///C:/Users/Hari/.gemini/antigravity/brain/bd604a5b-727a-4195-9b29-1c82cc657730/localhost_verification_1776603236818.png)

## 🚀 Key Features

- **Visual Orchestration**: Drag-and-drop node library (Start, Task, Approval, Auto-Step, End).
- **Dynamic Configuration**: Context-aware configuration panel for fine-grained node control.
- **Simulation Sandbox**: A built-in execution engine that validates paths, detects logical cycles, and identifies disconnected nodes.
- **Dual-Theme Support**: Persistent Dark and Light modes with a premium, glassmorphism-inspired UI.
- **Mock Automation Layer**: Integration with simulated API actions for end-to-end testing of triggers.

## 🛠️ Technical Stack

- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build System**: [Vite](https://vitejs.dev/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Visual Engine**: [React Flow](https://reactflow.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS with modern CSS Variable tokens for theming.

## 🧠 Deep Dive: Solving a Tricky Frontend Bug

### The Challenge: Cycle Detection in Infinite Workflows
**The Problem**: While designing visual workflows, users can accidentally create infinite loops (e.g., Node A -> Node B -> Node A). Without detection, the simulation engine would enter an infinite recursion, locking the browser thread.

**The Solution**: I implemented a **Depth-First Search (DFS) traversal** with a `visited` set to track the execution path.
- **Logic**: During the simulation traversal, we maintain a `Set` of node IDs that have already been visited in the current execution branch.
- **Detection**: Before moving to the next node, we check if its ID exists in the `Set`. If it does, we halt the simulation and log a precise "Cycle Detected" error to the user, protecting the application state.

```typescript
// Simplified logic from src/api/mockApi.ts
const visited = new Set();
while (currentNode) {
  if (visited.has(currentNode?.id)) {
    logs.push({ type: 'error', message: 'Simulation error: Cycle detected.' });
    break;
  }
  visited.add(currentNode.id);
  // ... continue traversal
}
```

## 📦 Getting Started

1. **Clone & Install**
   ```bash
   npm install
   ```
2. **Run Dev Server**
   ```bash
   npm run dev
   ```
3. **Build for Production**
   ```bash
   npm run build
   ```

---
*Created with passion for the Tredence Studio AI Agents Engineering Internship - 2025.*

