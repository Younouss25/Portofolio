
export function Badge({ children, className="" }) {
  return <span className={className + " px-2 py-1 border rounded-full text-xs"}>{children}</span>;
}
