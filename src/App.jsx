// 📦 Imports
import React, { useState, useRef, useCallback, useEffect } from 'react';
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
const initialNodes = [];
const initialEdges = [];

const getColor = (type) => {
  switch (type) {
    case 'positive': return '#00c853';
    case 'neutral': return '#ffd600';
    case 'negative': return '#d50000';
    default: return '#6200ea'; // root
  }
};

// 🔧 App Component
export default function App() {
  const [nodes, setNodes] = useState(() => {
    const saved = localStorage.getItem('nodeverse-nodes');
    return saved ? JSON.parse(saved) : initialNodes;
  });
  const [edges, setEdges] = useState(() => {
    const saved = localStorage.getItem('nodeverse-edges');
    return saved ? JSON.parse(saved) : initialEdges;
  });
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const stopGenerationRef = useRef(false);
  const reactFlowWrapper = useRef(null);
  const nodeIdRef = useRef(1);

  // 💾 Persist to LocalStorage
  useEffect(() => {
    localStorage.setItem('nodeverse-nodes', JSON.stringify(nodes));
    localStorage.setItem('nodeverse-edges', JSON.stringify(edges));
  }, [nodes, edges]);

  // 🆔 Initialize Node ID
  useEffect(() => {
    if (nodes.length > 0) {
      const maxId = Math.max(...nodes.map((n) => {
        const idNum = parseInt(n.id);
        return isNaN(idNum) ? 0 : idNum;
      }));
      nodeIdRef.current = maxId + 1;
    }
  }, []);

  // 🤖 AI Logic with Domino Effect Thinking (Updated: Using Puter AI API)
  const createAIChildren = useCallback(async (text, parentId, parentPos, depth = 1) => {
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
        const newId = `${nodeIdRef.current++}`;
        return {
          id: newId,
          data: { label: line.replace(/^\d+\.\s*/, '') },
          position: {
            x: parentPos.x + 350,
            y: parentPos.y + (idx - 1) * 150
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

      // Recursively expand each child
      for (const n of newNodes) {
        if (stopGenerationRef.current) break;
        await createAIChildren(n.data.label, n.id, n.position, depth - 1);
      }

    } catch (err) {
      const errMsg = err.response?.data?.error?.message || err.message;
      alert(`❌ AI Error: ${errMsg}`);
      console.error('❌ Full error:', err.response?.data || err);
    }
  }, [setNodes, setEdges]);

  const handleExport = () => {
    if (reactFlowWrapper.current) {
      html2canvas(reactFlowWrapper.current).then((canvas) => {
        canvas.toBlob((blob) => {
          saveAs(blob, 'nodeverse-mindmap.png');
        });
      });
    }
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the entire mind map?')) {
      setNodes([]);
      setEdges([]);
      localStorage.removeItem('nodeverse-nodes');
      localStorage.removeItem('nodeverse-edges');
      nodeIdRef.current = 1;
    }
  };

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    stopGenerationRef.current = false;

    const rootId = `${nodeIdRef.current++}`;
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

    await createAIChildren(prompt, rootId, rootNode.position);

    setPrompt('');
    setLoading(false);
  };

  const handleStop = () => {
    stopGenerationRef.current = true;
    setLoading(false);
  };

  const onNodeClick = async (_event, node) => {
    stopGenerationRef.current = false;
    setLoading(true);
    await createAIChildren(node.data.label, node.id, node.position);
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

        {/* 🎨 Color Legend Overlay */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          backgroundColor: 'rgba(34, 34, 34, 0.9)',
          padding: '15px',
          borderRadius: '10px',
          border: '1px solid #444',
          color: '#fff',
          zIndex: 10,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          fontSize: '0.9rem'
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '5px', borderBottom: '1px solid #555', paddingBottom: '5px' }}>Legend</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '15px', height: '15px', backgroundColor: '#6200ea', borderRadius: '3px' }}></div>
            <span>Root / Origin</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '15px', height: '15px', backgroundColor: '#00c853', borderRadius: '3px' }}></div>
            <span>Positive Effect</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '15px', height: '15px', backgroundColor: '#ffd600', borderRadius: '3px' }}></div>
            <span>Neutral Effect</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '15px', height: '15px', backgroundColor: '#d50000', borderRadius: '3px' }}></div>
            <span>Negative Effect</span>
          </div>
        </div>
      </div>
    </div>
  );
}
