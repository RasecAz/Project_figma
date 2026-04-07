import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Monitor, 
  MessageSquare, 
  Share2, 
  Settings, 
  LogOut,
  Lock,
  Wifi,
  Shield
} from 'lucide-react';

export function RemoteControl() {
  const navigate = useNavigate();
  const [isConnecting, setIsConnecting] = useState(true);
  const [connectionLogs] = useState([
    '> Estableciendo túnel seguro...',
    '> Verificando credenciales del cliente...',
    '> Encriptando canal de comunicación...',
    '> Solicitando acceso al sistema remoto...',
    '> Esperando autorización del cliente...',
  ]);

  setTimeout(() => setIsConnecting(false), 3000);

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
              INTERVENCIÓN REMOTA ACTIVA
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield size={20} style={{ color: 'var(--color-cyan)' }} />
              <span 
                className="text-sm"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}
              >
                ENCRIPTACIÓN AES-256
              </span>
            </div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full"
              style={{ background: '#00FF00', boxShadow: '0 0 10px #00FF00' }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Remote Desktop Viewport */}
        <div className="lg:col-span-9">
          <div className="glass-panel p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Monitor size={24} style={{ color: 'var(--color-cyan)' }} />
                <h2 
                  className="text-lg font-bold"
                  style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
                >
                  VISTA REMOTA - PC CLIENTE #350741
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <Wifi size={16} style={{ color: '#00FF00' }} />
                <span 
                  className="text-xs"
                  style={{ fontFamily: 'var(--font-mono)', color: '#00FF00' }}
                >
                  CONEXIÓN ESTABLE
                </span>
              </div>
            </div>

            {/* Remote Desktop Screen */}
            <div 
              className="relative bg-black/80 rounded-lg overflow-hidden"
              style={{ aspectRatio: '16/9' }}
            >
              {isConnecting ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4"
                    />
                    <p 
                      className="text-lg mb-4 text-glow-cyan"
                      style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
                    >
                      SOLICITANDO ACCESO AL SISTEMA...
                    </p>
                    <p 
                      className="text-sm"
                      style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-amber)' }}
                    >
                      [RESPUESTA PENDIENTE]
                    </p>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0">
                  {/* Simulated Windows Desktop */}
                  <div 
                    className="w-full h-full p-4"
                    style={{
                      background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                      filter: 'blur(2px)',
                    }}
                  >
                    <div className="flex gap-4 flex-wrap">
                      {[...Array(8)].map((_, i) => (
                        <div key={i} className="w-16 flex flex-col items-center gap-1">
                          <div className="w-12 h-12 bg-white/20 rounded"></div>
                          <div className="w-full h-2 bg-white/20 rounded"></div>
                        </div>
                      ))}
                    </div>
                    <div 
                      className="absolute bottom-0 left-0 right-0 h-12 bg-black/40"
                      style={{ backdropFilter: 'blur(20px)' }}
                    ></div>
                  </div>

                  {/* Access Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="glass-panel p-8 text-center max-w-md"
                    >
                      <Lock size={48} className="mx-auto mb-4 glow-cyan" style={{ color: 'var(--color-cyan)' }} />
                      <p 
                        className="text-xl mb-4 text-glow-cyan"
                        style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
                      >
                        ACCESO CONCEDIDO
                      </p>
                      <p 
                        className="text-sm mb-6"
                        style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}
                      >
                        Sistema remoto bajo control del técnico.
                        Todas las acciones están siendo registradas.
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 rounded-lg font-bold glow-cyan"
                        style={{ 
                          fontFamily: 'var(--font-mono)',
                          background: 'var(--color-cyan)',
                          color: '#000',
                        }}
                      >
                        INICIAR SESIÓN
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              )}

              {/* Scan Line Effect */}
              <motion.div
                animate={{ y: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-x-0 h-1 pointer-events-none"
                style={{
                  background: 'linear-gradient(to bottom, transparent, var(--color-cyan), transparent)',
                  opacity: 0.3,
                }}
              />
            </div>

            {/* Connection Status Log */}
            <div className="mt-4 p-4 bg-black/60 rounded-lg">
              <p 
                className="text-xs mb-2 opacity-60"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                LOG DE CONEXIÓN:
              </p>
              {connectionLogs.map((log, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.3 }}
                  className="text-xs mb-1"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}
                >
                  {log}
                </motion.p>
              ))}
            </div>
          </div>
        </div>

        {/* Control Panel Sidebar */}
        <div className="lg:col-span-3">
          <div className="glass-panel p-6">
            <h2 
              className="text-lg font-bold mb-6"
              style={{ fontFamily: 'var(--font-header)', color: 'var(--color-cyan)' }}
            >
              PANEL DE CONTROL
            </h2>

            <div className="space-y-3 mb-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 bg-black/40 rounded-lg border border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all flex items-center gap-3"
              >
                <MessageSquare size={20} style={{ color: 'var(--color-cyan)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}>
                  CHAT DE VOZ
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 bg-black/40 rounded-lg border border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all flex items-center gap-3"
              >
                <Share2 size={20} style={{ color: 'var(--color-cyan)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}>
                  COMPARTIR PANTALLA
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 bg-black/40 rounded-lg border border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all flex items-center gap-3"
              >
                <Settings size={20} style={{ color: 'var(--color-cyan)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-silver)' }}>
                  HERRAMIENTAS
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 bg-black/40 rounded-lg border border-red-500/30 hover:border-red-500 hover:bg-red-500/10 transition-all flex items-center gap-3"
              >
                <LogOut size={20} style={{ color: '#ff4444' }} />
                <span style={{ fontFamily: 'var(--font-mono)', color: '#ff4444' }}>
                  FINALIZAR SESIÓN
                </span>
              </motion.button>
            </div>

            {/* Status Feed */}
            <div className="border-t border-gray-700 pt-4">
              <p 
                className="text-xs mb-3 opacity-60"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                ESTADO DE CONEXIÓN:
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
                  <span className="opacity-60">Latencia:</span>
                  <span style={{ color: '#00FF00' }}>12ms</span>
                </div>
                <div className="flex justify-between text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
                  <span className="opacity-60">Ancho de banda:</span>
                  <span style={{ color: '#00FF00' }}>850 Mbps</span>
                </div>
                <div className="flex justify-between text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
                  <span className="opacity-60">Encriptación:</span>
                  <span style={{ color: 'var(--color-cyan)' }}>ACTIVA</span>
                </div>
                <div className="flex justify-between text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
                  <span className="opacity-60">AI Monitor:</span>
                  <span style={{ color: 'var(--color-cyan)' }}>OBSERVANDO</span>
                </div>
              </div>
            </div>

            {/* Emergency Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-6 p-4 rounded-lg font-bold text-lg glow-amber"
              style={{ 
                fontFamily: 'var(--font-header)',
                background: 'var(--color-amber)',
                color: '#000',
              }}
            >
              INTERVENCIÓN MANUAL
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
