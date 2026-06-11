const COLORS = {
  orange: 'bg-orange-50 text-orange-600 border-orange-100',
  purple: 'bg-purple-50 text-purple-600 border-purple-100',
  pink:   'bg-pink-50 text-pink-600 border-pink-100',
  green:  'bg-emerald-50 text-emerald-600 border-emerald-100',
  blue:   'bg-blue-50 text-blue-600 border-blue-100',
  amber:  'bg-amber-50 text-amber-600 border-amber-100',
  gray:   'bg-gray-100 text-gray-600 border-gray-200',
  white:  'bg-white/10 text-white border-white/20',
};

const Badge = ({ children, color = 'gray', className = '' }) => (
  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${COLORS[color]} ${className}`}>
    {children}
  </span>
);

export default Badge;
