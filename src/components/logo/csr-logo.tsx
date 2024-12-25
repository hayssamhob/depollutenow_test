import { motion } from 'framer-motion';

export function CSRLogo() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative w-32 h-32 md:w-40 md:h-40"
    >
      {/* Outer circle */}
      <div className="absolute inset-0 rounded-full border-4 border-white/30 backdrop-blur-sm" />
      
      {/* Inner rotating circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 rounded-full border-2 border-dashed border-green-400/70"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute inset-4 rounded-full border-2 border-dashed border-blue-400/70"
      />
      
      {/* CSR Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <span className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
            CSR
          </span>
          <span className="block text-xs md:text-sm text-white/90 mt-1">CREDITS</span>
        </div>
      </div>
    </motion.div>
  );
}
