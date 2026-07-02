export default function Button({ children, variant='primary', size='', className='', ...props }) {
  const variantClass = {
    primary:'btn-primary', success:'btn-success', danger:'btn-danger',
    warning:'btn-warning', info:'btn-info', outline:'btn-outline',
  }[variant] || 'btn-primary';
  const sizeClass = size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : '';

  return (
    <button className={`btn ${variantClass} ${sizeClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
