import { motion } from 'framer-motion';

const VARIANTS = {
  primary:   'gradient-bg text-white shadow-lg hover:shadow-orange-500/30 hover:opacity-90',
  secondary: 'bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:shadow-md',
  ghost:     'text-white border border-white/25 hover:bg-white/10',
  outline:   'text-brand-orange border border-brand-orange/40 hover:bg-orange-50',
  dark:      'bg-white/10 text-white border border-white/15 hover:bg-white/20',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm rounded-xl',
  md: 'px-6 py-3 text-sm rounded-xl',
  lg: 'px-8 py-4 text-base rounded-2xl',
  xl: 'px-10 py-5 text-lg rounded-2xl',
};

const Button = ({ children, variant = 'primary', size = 'md', className = '', href, onClick, type = 'button', disabled = false }) => {
  const base = `inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer select-none ${VARIANTS[variant]} ${SIZES[size]} ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`;

  if (href) {
    return (
      <motion.a href={href} className={base} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} className={base} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
      {children}
    </motion.button>
  );
};

export default Button;
