// 📦 Imports
import React, { useState, useRef, useEffect } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  applyEdgeChanges,
  applyNodeChanges,
} from 'reactflow';
import 'reactflow/dist/style.css';
import axios from 'axios';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

// 🧠 Initial State & Helpers
const initialNodes = JSON.parse(localStorage.getItem('mindmap-nodes')) || [];
const initialEdges = JSON.parse(localStorage.getItem('mindmap-edges')) || [];

// 🆔 Initialize nodeId by finding the max ID in existing nodes
const getMaxId = (nodes) => {
  const ids = nodes.map((n) => parseInt(n.id)).filter((id) => !isNaN(id));
  return ids.length > 0 ? Math.max(...ids) : 0;
};
let nodeId = getMaxId(initialNodes) + 1;

const getColor = (type) => {
  switch (type) {
    case 'positive': return '#00c853';
    case 'neutral': return '#ffd600';
    case 'negative': return '#d50000';
    default: return '#6200ea'; // root
  }
};

// 🤖 AI Logic with Domino Effect Thinking (Updated: Using Puter AI API)
const createAIChildren = async (text, parentId, setNodes, setEdges, stopGenerationRef, depth = 1) => {
  try {
    if (stopGenerationRef.current || depth < 0) return;
    const res = await axios.post(
      'https://api.puter.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are an expert in cause-and-effect analysis.

Given a news headline or event, break it down into a chain of consequences, like a domino effect.

Each node must:
- Be short (max 15 words)
- Represent one specific consequence
- Be categorized as either: 'positive', 'neutral', or 'negative'
- Be logically linked to the prompt

Return only 3 outputs: one of each type.`
          },
          { role: 'user', content: text }
        ]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    const content = res.data.choices?.[0]?.message?.content || '';
    const lines = content.split('\n').filter(Boolean).slice(0, 3);
    const childTypes = ['positive', 'neutral', 'negative'];

    const newNodes = lines.map((line, idx) => {
      const newId = `${nodeId++}`;
      return {
        id: newId,
        data: { label: line.replace(/^\d+\.\s*/, '') },
        position: {
          x: 300 + Math.random() * 300,
          y: 200 + Math.random() * 300
        },
        style: {
          background: getColor(childTypes[idx]),
          color: '#fff',
          borderRadius: 12,
          padding: 10,
          fontWeight: 'bold',
          fontSize: 14,
          maxWidth: 300
        }
      };
    });

    const newEdges = newNodes.map((n) => ({
      id: `${parentId}-${n.id}`,
      source: parentId,
      target: n.id
    }));

    setNodes((nds) => [...nds, ...newNodes]);
    setEdges((eds) => [...eds, ...newEdges]);

    // Recursively expand each child if depth permits
    if (depth > 0) {
      for (const n of newNodes) {
        if (stopGenerationRef.current) break;
        await createAIChildren(n.data.label, n.id, setNodes, setEdges, stopGenerationRef, depth - 1);
      }
    }

  } catch (err) {
    const errMsg = err.response?.data?.error?.message || err.message;
    alert(`❌ AI Error: ${errMsg}`);
    console.error('❌ Full error:', err.response?.data || err);
  }
};


// 🔧 App Component
export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  // 💾 Persist state to localStorage
  useEffect(() => {
    localStorage.setItem('mindmap-nodes', JSON.stringify(nodes));
  }, [nodes]);

  useEffect(() => {
    localStorage.setItem('mindmap-edges', JSON.stringify(edges));
  }, [edges]);

  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const stopGenerationRef = useRef(false);
  const reactFlowWrapper = useRef(null);

  const handleExport = () => {
    if (reactFlowWrapper.current) {
      html2canvas(reactFlowWrapper.current).then((canvas) => {
        canvas.toBlob((blob) => {
          saveAs(blob, 'nodeverse-mindmap.png');
        });
      });
    }
  };

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    stopGenerationRef.current = false;

    const rootId = `${nodeId++}`;
    const rootNode = {
      id: rootId,
      data: { label: prompt },
      position: { x: 500, y: 50 },
      style: {
        background: '#6200ea',
        color: '#fff',
        borderRadius: 12,
        padding: 12,
        fontWeight: 'bold',
        fontSize: 16,
        maxWidth: 300
      }
    };

    setNodes([rootNode]);
    setEdges([]);

    await createAIChildren(prompt, rootId, setNodes, setEdges, stopGenerationRef, 1);

    setPrompt('');
    setLoading(false);
  };

  const handleStop = () => {
    stopGenerationRef.current = true;
    setLoading(false);
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the entire mind map?')) {
      setNodes([]);
      setEdges([]);
      localStorage.removeItem('mindmap-nodes');
      localStorage.removeItem('mindmap-edges');
      nodeId = 1;
    }
  };

  const onNodeClick = async (_event, node) => {
    stopGenerationRef.current = false;
    setLoading(true);
    // When clicking a node, we only want to generate its immediate children (depth 0)
    await createAIChildren(node.data.label, node.id, setNodes, setEdges, stopGenerationRef, 0);
    setLoading(false);
  };

  return (
    <div style={{ height: '100vh', width: '100vw', backgroundColor: '#111', display: 'flex', flexDirection: 'column' }}>
      {/* 🔝 Header */}
      <div style={{
        padding: '1rem 2rem',
        backgroundColor: '#222',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '1.8rem' }}>🧠</span>
          <h2 style={{ color: '#fff', margin: 0 }}>NodeVerse MVP</h2>
        </div>

        {/* 🔍 Prompt Input */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter a news/event prompt..."
            style={{
              padding: '10px',
              width: '300px',
              borderRadius: '8px',
              border: '1px solid #555',
              color: '#fff',
              backgroundColor: '#333'
            }}
          />
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              padding: '10px 20px',
              backgroundColor: '#00bcd4',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? 'Thinking...' : 'Generate Node'}
          </button>
          <button
            onClick={handleStop}
            disabled={!loading}
            style={{
              padding: '10px',
              backgroundColor: '#ff4d4d',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: !loading ? 'not-allowed' : 'pointer',
              opacity: !loading ? 0.7 : 1,
            }}
          >
            ⏹ Stop
          </button>
          <button
            onClick={handleClear}
            disabled={loading || nodes.length === 0}
            style={{
              padding: '10px 20px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: loading || nodes.length === 0 ? 'not-allowed' : 'pointer',
              opacity: loading || nodes.length === 0 ? 0.7 : 1,
            }}
          >
            Clear All
          </button>
          <button
            onClick={handleExport}
            disabled={loading || nodes.length === 0}
            style={{
              padding: '10px 20px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: loading || nodes.length === 0 ? 'not-allowed' : 'pointer',
              opacity: loading || nodes.length === 0 ? 0.7 : 1,
            }}
          >
            Export as PNG
          </button>
        </div>
      </div>

      {/* 🧠 ReactFlow Canvas */}
      <div style={{ flexGrow: 1, position: 'relative' }} ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={(changes) => setNodes((nds) => applyNodeChanges(changes, nds))}
          onEdgesChange={(changes) => setEdges((eds) => applyEdgeChanges(changes, eds))}
          onNodeClick={onNodeClick}
          fitView
          style={{ backgroundColor: '#1a1a1a' }}
        >
          <MiniMap style={{ backgroundColor: '#222' }} />
          <Controls />
          <Background variant="dots" gap={12} size={1} />
        </ReactFlow>

        {/* 🎨 Color Legend */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          backgroundColor: 'rgba(34, 34, 34, 0.9)',
          padding: '12px',
          borderRadius: '8px',
          border: '1px solid #444',
          color: '#fff',
          zIndex: 10,
          fontSize: '0.85rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          pointerEvents: 'none'
        }}>
          <div style={{ fontWeight: 'bold', borderBottom: '1px solid #444', paddingBottom: '4px', marginBottom: '4px' }}>Legend</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#6200ea' }}></div>
            <span>Root Event</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#00c853' }}></div>
            <span>Positive Impact</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffd600' }}></div>
            <span>Neutral Impact</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#d50000' }}></div>
            <span>Negative Impact</span>
          </div>
        </div>
      </div>
    </div>
  );
}
