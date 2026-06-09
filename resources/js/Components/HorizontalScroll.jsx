export default function HorizontalScroll({ children, className = '' }) {
  return (
    <div className={`flex gap-4 overflow-x-auto scrollbar-hide pb-4 ${className}`}>
        {children}
    </div>
  );
}