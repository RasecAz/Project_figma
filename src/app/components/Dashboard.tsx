import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { 
  Brain, 
  Activity, 
  AlertCircle, 
  CheckCircle, 
  Wrench, 
  Package, 
  FileText, 
  Wifi 
} from 'lucide-react';

interface Mission {
  id: string;
  client: string;
  status: 'ok' | 'diagnosing' | 'critical';
  issue: string;
}

export function Dashboard() {
  const navigate = useNavigate();
  const [missions] = useState<Mission[]>([
    { id: '350741', client: 'PC WORKSTATION #1', status: 'critical', issue: 'PSU Failure' },
    { id: '350742', client: 'LAPTOP CLIENTE A', status: 'diagnosing', issue: 'Thermal Issues' },
    { id: '350743', client: 'SERVER RACK B', status: 'ok', issue: 'Maintenance Check' },
    { id: '350744', client: 'PC GAMING #3', status: 'diagnosing', issue: 'GPU Artifacts' },
  ]);

  const [logs] = useState([
    '> Sistema iniciado correctamente...',
    '> Conectando con base de datos central...',
    '> ALERTA: PSU crítico detectado en Cliente #350741',
    '> Analizando parámetros térmicos en Cliente #350742...',
    '> Recomendación: Verificar voltaje carril 12V',
    '> AI sugiere: Reemplazo inmediato PSU modelo ATX-850W',
    '> Temperatura GPU elevada: 87°C en Cliente #350744',
    '> Procesando diagnóstico profundo...',
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ok': return '#00FF00';
      case 'diagnosing': return 'var(--color-amber)';
      case 'critical': return '#FF0000';
      default: return 'var(--color-silver)';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ok': return <CheckCircle size={16} />;
      case 'diagnosing': return <Activity size={16} />;
      case 'critical': return <AlertCircle size={16} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen p-6">
      {/* Top Navigation */}
      <div className="glass-panel p-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Brain size={32} style={{ color: 'var(--color-cyan)' }} className="glow-cyan" />
          <h1 
            className="text-2xl font-bold"
            style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
          >
            ProjectHeaven.AI
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full"
              style={{ background: '#00FF00', boxShadow: '0 0 10px #00FF00' }}
            />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>
              Técnico: C. AUGUSTO
            </span>
          </div>
          <span 
            className="text-xs px-3 py-1 rounded-full"
            style={{ 
              fontFamily: 'var(--font-mono)',
              background: 'rgba(0, 255, 255, 0.2)',
              color: 'var(--color-cyan)',
            }}
          >
            AI ACTIVE
          </span>
        </div>
      </div>

      {/* Main Body - 3 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Panel - Mission Status */}
        <div className="lg:col-span-3">
          <div className="glass-panel p-6">
            <h2 
              className="text-lg font-bold mb-4 text-glow-cyan"
              style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
            >
              ESTADO DE MISIONES
            </h2>
            <div className="space-y-3">
              {missions.map((mission) => (
                <motion.div
                  key={mission.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => navigate('/diagnosis')}
                  className="p-3 bg-black/40 rounded-lg border border-gray-700 cursor-pointer hover:border-cyan-500 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      style={{ color: getStatusColor(mission.status) }}
                    >
                      {getStatusIcon(mission.status)}
                    </div>
                    <span 
                      className="text-sm font-bold"
                      style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}
                    >
                      #{mission.id}
                    </span>
                  </div>
                  <p className="text-xs mb-1" style={{ fontFamily: 'var(--font-mono)' }}>
                    {mission.client}
                  </p>
                  <p className="text-xs opacity-60" style={{ fontFamily: 'var(--font-mono)' }}>
                    {mission.issue}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Panel - Copilot Output */}
        <div className="lg:col-span-6">
          <div className="glass-panel p-6 h-full">
            <div className="flex items-center gap-3 mb-4">
              <Brain size={24} style={{ color: 'var(--color-cyan)' }} />
              <h2 
                className="text-lg font-bold text-glow-cyan"
                style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
              >
                COPILOTO COGNITIVO - FLUJO DE DATOS
              </h2>
            </div>
            
            <div 
              className="bg-black/60 p-4 rounded-lg h-[500px] overflow-y-auto"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {logs.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="mb-2 text-sm"
                  style={{ 
                    color: log.includes('ALERTA') || log.includes('crítico') 
                      ? 'var(--color-amber)' 
                      : 'var(--color-silver)' 
                  }}
                >
                  {log}
                </motion.div>
              ))}
              
              <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block w-2 h-4 ml-1"
                style={{ background: 'var(--color-cyan)' }}
              />
            </div>

            <div className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Ingrese comando o consulta..."
                className="flex-1 px-4 py-2 bg-black/40 border border-cyan-500/50 rounded-lg focus:outline-none focus:border-cyan-500"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}
              />
              <button
                className="px-6 py-2 rounded-lg font-bold glow-cyan"
                style={{ 
                  fontFamily: 'var(--font-mono)',
                  background: 'var(--color-cyan)',
                  color: '#000',
                }}
              >
                ENVIAR
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel - Quick Actions */}
        <div className="lg:col-span-3">
          <div className="glass-panel p-6">
            <h2 
              className="text-lg font-bold mb-4 text-glow-cyan"
              style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
            >
              ACCIONES RÁPIDAS
            </h2>
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/diagnosis')}
                className="w-full p-4 bg-black/40 rounded-lg border border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all flex items-center gap-3"
              >
                <Wrench size={20} style={{ color: 'var(--color-cyan)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}>
                  NUEVO DIAGNÓSTICO
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 bg-black/40 rounded-lg border border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all flex items-center gap-3"
              >
                <Package size={20} style={{ color: 'var(--color-cyan)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}>
                  SOLICITAR PIEZAS
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 bg-black/40 rounded-lg border border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all flex items-center gap-3"
              >
                <FileText size={20} style={{ color: 'var(--color-cyan)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}>
                  CREAR REPORTE
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/remote')}
                className="w-full p-4 bg-black/40 rounded-lg border border-amber-500/30 hover:border-amber-500 hover:bg-amber-500/10 transition-all flex items-center gap-3"
              >
                <Wifi size={20} style={{ color: 'var(--color-amber)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}>
                  CONEXIÓN REMOTA
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
