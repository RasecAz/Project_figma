import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Brain } from 'lucide-react';

export function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/auth');
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Cascading code background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-xs opacity-10"
            style={{
              left: `${i * 20 + 10}%`,
              fontFamily: 'var(--font-mono)',
              color: 'var(--color-silver)',
            }}
            initial={{ y: -100 }}
            animate={{ y: '100vh' }}
            transition={{
              duration: 15,
              repeat: Infinity,
              delay: i * 2,
              ease: 'linear',
            }}
          >
            <div className="flex flex-col gap-2">
              {[...Array(30)].map((_, j) => (
                <div key={j}>
                  {Math.random().toString(2).substring(2, 50)}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Radial gradient overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(16, 16, 16, 0.8) 70%)',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h1 
            className="text-6xl md:text-8xl font-bold mb-4 text-glow-cyan"
            style={{ 
              fontFamily: 'var(--font-header)',
              color: 'var(--color-cyan)',
            }}
          >
            ProjectHeaven.AI
          </h1>
          <p 
            className="text-2xl md:text-3xl tracking-wider"
            style={{ 
              fontFamily: 'var(--font-header)',
              color: 'var(--color-silver)',
            }}
          >
            Soporte Técnico de Élite
          </p>
        </motion.div>

        {/* AI Brain Icon */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative"
        >
          <div className="absolute inset-0 glow-cyan rounded-full blur-xl" />
          <div className="absolute inset-0 glow-amber rounded-full blur-xl opacity-50" />
          <Brain 
            size={80} 
            className="relative z-10"
            style={{ color: 'var(--color-cyan)' }}
            strokeWidth={1.5}
          />
        </motion.div>

        {/* Status text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.7, 1] }}
          transition={{ duration: 2, delay: 1 }}
          className="text-sm tracking-widest"
          style={{ 
            fontFamily: 'var(--font-mono)',
            color: 'var(--color-silver)',
          }}
        >
          Inicializando Diagnóstico...
        </motion.p>

        {/* Loading bar */}
        <motion.div
          className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'var(--color-cyan)' }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.5, delay: 1.5 }}
          />
        </motion.div>
      </div>
    </div>
  );
}
