import { Mail, GraduationCap } from 'lucide-react'

// Lucide no longer ships brand logos, so those are small inline SVGs.
const Brand = ({ d, size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d={d} />
  </svg>
)

export const icons = {
  github: (p) => <Brand {...p} d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49v-1.9c-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.4 9.4 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9v2.81c0 .27.18.6.69.49A10.14 10.14 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />,
  linkedin: (p) => <Brand {...p} d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.4c0-1.29-.02-2.95-1.9-2.95-1.9 0-2.19 1.4-2.19 2.85V21h-4z" />,
  x: (p) => <Brand {...p} d="M17.53 3h3.07l-6.7 7.66L21.8 21h-6.18l-4.84-6.33L5.24 21H2.17l7.17-8.19L1.78 3h6.33l4.37 5.78zm-1.08 16.17h1.7L7.2 4.74H5.38z" />,
  instagram: ({ size = 18 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
    </svg>
  ),
  orcid: ({ size = 18 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <text x="12" y="15.6" fontSize="10" fontWeight="700" textAnchor="middle" fill="currentColor">iD</text>
    </svg>
  ),
  email: ({ size = 18 }) => <Mail size={size} aria-hidden="true" />,
  scholar: ({ size = 18 }) => <GraduationCap size={size} aria-hidden="true" />,
}
