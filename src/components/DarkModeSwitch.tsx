import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext'

type DarkModeSwitchProps = {
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'w-5 h-5',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
} as const

export default function DarkModeSwitch({ size = 'md' }: DarkModeSwitchProps) {
  const themeCtx = useContext(ThemeContext)
  const isDark = themeCtx?.theme === 'dark'

  const handleThemeToggle = () => {
    if (themeCtx) {
      themeCtx.setTheme(isDark ? 'light' : 'dark')
    }
  }

  return (
    <button
      type="button"
      onClick={handleThemeToggle}
      aria-label={isDark ? 'Skift til lys tilstand' : 'Skift til mørk tilstand'}
      className={`relative uppercase text-label hover:text-text transition-colors text-sm whitespace-nowrap m-0 p-0 active:scale-95 transition-transform ${sizeClasses[size]}`}
    >
      <span className="relative block w-full h-full">
        {/* Sun icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          width="1em"
          height="1em"
          fill="currentColor"
          strokeLinecap="round"
          className={`theme-toggle-icon absolute inset-0 w-full h-full ${!isDark ? 'theme-toggle-icon--enter' : 'theme-toggle-icon--exit'}`}
          viewBox="0 0 32 32"
        >
          <clipPath id="theme-toggle__sun__cutout">
            <path d="M0-5h30a1 1 0 0 0 9 13v24H0Z" />
          </clipPath>
          <g clipPath="url(#theme-toggle__sun__cutout)">
            <circle cx="16" cy="16" r="9.34" />
            <g stroke="currentColor" strokeWidth="1.5">
              <path d="M16 5.5v-4" />
              <path d="M16 30.5v-4" />
              <path d="M1.5 16h4" />
              <path d="M26.5 16h4" />
              <path d="m23.4 8.6 2.8-2.8" />
              <path d="m5.7 26.3 2.9-2.9" />
              <path d="m5.8 5.8 2.8 2.8" />
              <path d="m23.4 23.4 2.9 2.9" />
            </g>
          </g>
        </svg>
        {/* Moon icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          width="1em"
          height="1em"
          fill="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`theme-toggle-icon absolute inset-0 w-full h-full ${isDark ? 'theme-toggle-icon--enter' : 'theme-toggle-icon--exit'}`}
          viewBox="0 0 32 32"
        >
          <path d="M16 4a8 8 0 0 0 12 12 12 12 0 1 1-12-12z" />
        </svg>
      </span>
    </button>
  )
}