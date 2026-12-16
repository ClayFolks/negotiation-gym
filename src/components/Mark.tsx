export function Mark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#143f34" />
      <rect x="5" y="7" width="14" height="11" rx="3" fill="#f3eee4" />
      <path d="M8 18.5 L6.2 22.2 L11.2 18.2" fill="#f3eee4" />
      <rect x="12" y="12" width="15" height="11" rx="3" fill="#e7c56a" />
      <path d="M22 23.2 L24.8 26.4 L18.8 23" fill="#e7c56a" />
    </svg>
  )
}
