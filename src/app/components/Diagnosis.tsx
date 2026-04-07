import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Brain, ArrowLeft, AlertTriangle, Cpu, HardDrive, Zap } from 'lucide-react';

interface DiagnosticNode {
  id: string;
  label: string;
  status: 'active' | 'warning' | 'normal';
  position: { x: number; y: number };
}

export function Diagnosis() {
  const navigate = useNavigate();
  const [logInput, setLogInput] = useState('');

  const nodes: DiagnosticNode[] = [
    { id: '1', label: 'PSU', status: 'warning', position: { x: 20, y: 40 } },
    { id: '2', label: '12V Rail', status: 'warning', position: { x: 35, y: 30 } },
    { id: '3', label: 'Motherboard', status: 'normal', position: { x: 50, y: 40 } },
    { id: '4', label: 'CPU', status: 'normal', position: { x: 65, y: 25 } },
    { id: '5', label: 'GPU', status: 'normal', position: { x: 65, y: 55 } },
    { id: '6', label: 'RAM', status: 'normal', position: { x: 80, y: 40 } },
  ];

  const connections = [
    { from: '1', to: '2' },
    { from: '2', to: '3' },
    { from: '3', to: '4' },
    { from: '3', to: '5' },
    { from: '3', to: '6' },
  ];

  const getNodeColor = (status: string) => {
    switch (status) {
      case 'warning': return 'var(--color-amber)';
      case 'active': return 'var(--color-cyan)';
      default: return 'var(--color-silver)';
    }
  };

  const systemInfo = [
    { label: 'CPU', value: 'Intel i7-12700K @ 3.6GHz' },
    { label: 'GPU', value: 'NVIDIA RTX 3080' },
    { label: 'RAM', value: '32GB DDR4 3200MHz' },
    { label: 'PSU', value: 'EVGA 850W 80+ Gold' },
    { label: 'Temp CPU', value: '68°C' },
    { label: 'Temp GPU', value: '74°C' },
    { label: '12V Rail', value: '11.87V ⚠️' },
    { label: '5V Rail', value: '5.02V' },
  ];

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="glass-panel p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-cyan-500/20 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} style={{ color: 'var(--color-cyan)' }} />
            </button>
            <h1 
              className="text-2xl font-bold text-glow-cyan"
              style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
            >
              MISIÓN: PC CLIENTE - ID #350741
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full"
              style={{ background: 'var(--color-amber)', boxShadow: '0 0 10px var(--color-amber)' }}
            />
            <span 
              className="text-sm"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-amber)' }}
            >
              DIAGNÓSTICO ACTIVO
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Diagnostic Tree */}
        <div className="lg:col-span-8">
          <div className="glass-panel p-6">
            <h2 
              className="text-lg font-bold mb-6"
              style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
            >
              ÁRBOL DE DIAGNÓSTICO
            </h2>

            {/* Flowchart Area */}
            <div className="relative bg-black/60 rounded-lg p-8 h-[400px]">
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {connections.map((conn, idx) => {
                  const fromNode = nodes.find(n => n.id === conn.from);
                  const toNode = nodes.find(n => n.id === conn.to);
                  if (!fromNode || !toNode) return null;

                  return (
                    <motion.line
                      key={idx}
                      x1={`${fromNode.position.x}%`}
                      y1={`${fromNode.position.y}%`}
                      x2={`${toNode.position.x}%`}
                      y2={`${toNode.position.y}%`}
                      stroke="var(--color-cyan)"
                      strokeWidth="2"
                      opacity="0.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: idx * 0.2 }}
                    />
                  );
                })}
              </svg>

              {nodes.map((node) => (
                <motion.div
                  key={node.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: parseInt(node.id) * 0.15 }}
                  className="absolute"
                  style={{
                    left: `${node.position.x}%`,
                    top: `${node.position.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <div
                    className="w-20 h-20 rounded-full border-2 flex items-center justify-center backdrop-blur-sm"
                    style={{
                      borderColor: getNodeColor(node.status),
                      background: `${getNodeColor(node.status)}10`,
                      boxShadow: node.status === 'warning' ? '0 0 20px var(--color-amber)' : 'none',
                    }}
                  >
                    <span 
                      className="text-xs font-bold text-center"
                      style={{ fontFamily: 'var(--font-mono)', color: getNodeColor(node.status) }}
                    >
                      {node.label}
                    </span>
                  </div>
                  {node.status === 'warning' && (
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute -top-2 -right-2"
                    >
                      <AlertTriangle size={20} style={{ color: 'var(--color-amber)' }} />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* AI Recommendation */}
            <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <div className="flex gap-4">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  <Brain size={40} style={{ color: 'var(--color-amber)' }} className="glow-amber" />
                </motion.div>
                <div>
                  <h3 
                    className="font-bold mb-2"
                    style={{ fontFamily: 'var(--font-header)', color: 'var(--color-amber)' }}
                  >
                    RECOMENDACIÓN AI
                  </h3>
                  <p 
                    className="text-sm"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}
                  >
                    Verifique voltaje en carril de 12V. Alta probabilidad de falla en PSU.
                    Voltaje actual: 11.87V (Nominal: 12V ±5%). Reemplazo recomendado.
                  </p>
                </div>
              </div>
            </div>

            {/* Manual Input */}
            <div className="mt-6">
              <label 
                className="block text-sm mb-2"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-cyan)' }}
              >
                LOG RESULTADOS
              </label>
              <textarea
                value={logInput}
                onChange={(e) => setLogInput(e.target.value)}
                placeholder="Registre sus observaciones y acciones realizadas..."
                rows={4}
                className="w-full px-4 py-3 bg-black/40 border border-cyan-500/50 rounded-lg focus:outline-none focus:border-cyan-500 resize-none"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}
              />
              <button
                className="mt-2 px-6 py-2 rounded-lg font-bold glow-cyan"
                style={{ 
                  fontFamily: 'var(--font-mono)',
                  background: 'var(--color-cyan)',
                  color: '#000',
                }}
              >
                GUARDAR LOG
              </button>
            </div>
          </div>
        </div>

        {/* System Info Panel */}
        <div className="lg:col-span-4">
          <div className="glass-panel p-6">
            <h2 
              className="text-lg font-bold mb-4"
              style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
            >
              INFORMACIÓN DEL SISTEMA
            </h2>

            <div className="space-y-3">
              {systemInfo.map((info, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="p-3 bg-black/40 rounded-lg"
                >
                  <div className="flex justify-between items-center">
                    <span 
                      className="text-xs opacity-60"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {info.label}
                    </span>
                    <span 
                      className="text-sm font-bold"
                      style={{ 
                        fontFamily: 'var(--font-mono)',
                        color: info.value.includes('⚠️') ? 'var(--color-amber)' : 'var(--color-silver)',
                      }}
                    >
                      {info.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Component Icons */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="p-4 bg-black/40 rounded-lg border border-cyan-500/30 flex flex-col items-center gap-2">
                <Cpu size={32} style={{ color: 'var(--color-cyan)' }} />
                <span 
                  className="text-xs"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}
                >
                  CPU OK
                </span>
              </div>
              <div className="p-4 bg-black/40 rounded-lg border border-cyan-500/30 flex flex-col items-center gap-2">
                <HardDrive size={32} style={{ color: 'var(--color-cyan)' }} />
                <span 
                  className="text-xs"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}
                >
                  STORAGE OK
                </span>
              </div>
              <div className="p-4 bg-black/40 rounded-lg border border-amber-500/30 flex flex-col items-center gap-2">
                <Zap size={32} style={{ color: 'var(--color-amber)' }} />
                <span 
                  className="text-xs"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-amber)' }}
                >
                  PSU WARN
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
