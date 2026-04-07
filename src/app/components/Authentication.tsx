import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Fingerprint, Eye, Lock } from 'lucide-react';

export function Authentication() {
  const navigate = useNavigate();
  const [techId, setTechId] = useState('');
  const [token, setToken] = useState('');

  const handleAuth = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Lock size={32} style={{ color: 'var(--color-cyan)' }} />
            <h1 
              className="text-4xl font-bold text-glow-cyan"
              style={{ 
                fontFamily: 'var(--font-header)',
                color: 'var(--color-cyan)',
              }}
            >
              CONEXIÓN SEGURA v3.1
            </h1>
          </div>
        </div>

        {/* Main Auth Panel */}
        <div className="glass-panel p-12">
          {/* Biometric Scanners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Fingerprint Scanner */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex flex-col items-center gap-4 p-6 rounded-lg border border-cyan-500/30 bg-cyan-500/5 cursor-pointer"
              onClick={handleAuth}
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent, var(--color-cyan), transparent)',
                    filter: 'blur(10px)',
                  }}
                />
                <div className="relative w-32 h-32 rounded-full border-2 flex items-center justify-center glow-cyan"
                  style={{ borderColor: 'var(--color-cyan)' }}
                >
                  <Fingerprint size={64} style={{ color: 'var(--color-cyan)' }} strokeWidth={1.5} />
                </div>
              </div>
              <p 
                className="text-lg tracking-wide"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-cyan)' }}
              >
                HUELLA DIGITAL
              </p>
            </motion.div>

            {/* Iris Scanner */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex flex-col items-center gap-4 p-6 rounded-lg border border-amber-500/30 bg-amber-500/5 cursor-pointer"
              onClick={handleAuth}
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full glow-amber blur-xl"
                />
                <div className="relative w-32 h-32 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: 'var(--color-amber)' }}
                >
                  <Eye size={64} style={{ color: 'var(--color-amber)' }} strokeWidth={1.5} />
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-full border-2"
                    style={{ borderColor: 'var(--color-amber)' }}
                  />
                </div>
              </div>
              <p 
                className="text-lg tracking-wide"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-amber)' }}
              >
                ESCANEO DE IRIS
              </p>
            </motion.div>
          </div>

          {/* Alternative Access */}
          <div className="border-t border-gray-700 pt-8 mb-8">
            <p 
              className="text-center text-sm mb-6 opacity-60"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              ACCESO ALTERNATIVO
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <input
                type="text"
                value={techId}
                onChange={(e) => setTechId(e.target.value)}
                placeholder="Ingrese ID de Técnico"
                className="px-4 py-3 bg-black/40 border rounded-lg focus:outline-none focus:border-cyan-500 transition-colors"
                style={{ 
                  fontFamily: 'var(--font-mono)',
                  borderColor: 'var(--color-cyan)',
                  color: 'var(--color-silver)',
                }}
              />
              <input
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Ingrese Token de Acceso"
                className="px-4 py-3 bg-black/40 border rounded-lg focus:outline-none focus:border-cyan-500 transition-colors"
                style={{ 
                  fontFamily: 'var(--font-mono)',
                  borderColor: 'var(--color-cyan)',
                  color: 'var(--color-silver)',
                }}
              />
            </div>
          </div>

          {/* Auth Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAuth}
            className="w-full py-4 rounded-lg font-bold text-lg tracking-widest glow-cyan transition-all"
            style={{ 
              fontFamily: 'var(--font-header)',
              background: 'var(--color-cyan)',
              color: '#000',
            }}
          >
            AUTENTICAR
          </motion.button>

          {/* Status Footer */}
          <p 
            className="text-center text-xs mt-6 opacity-50"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            SISTEMA DE SEGURIDAD MULTINIVEL | ENCRIPTACIÓN AES-256
          </p>
        </div>
      </motion.div>
    </div>
  );
}
