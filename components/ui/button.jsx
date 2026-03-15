
export function Button({ children, className="", asChild }) {
  return <button className={className + " border px-4 py-2 rounded-lg"}>{children}</button>;
}
