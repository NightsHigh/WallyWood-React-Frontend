import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import DarkModeSwitch from './DarkModeSwitch'

type NavBarProps = {
  title?: string
  home?: string
  plakater?: string
  omOs?: string
  kontakt?: string
  logIn?: string
  cart?: string
}

const linkClass = 'uppercase text-label hover:text-text transition-colors'

function getLinkClass(isActive: boolean) {
  return isActive ? 'text-text' : linkClass
}

function NavContent({ title, home, plakater, omOs, kontakt, logIn }: NavBarProps) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="border-b border-line dark:border-gray-700 py-4 px-6 sm:px-8 md:px-10 overflow-hidden">
      <nav className="flex items-center justify-between gap-3 min-w-0">
        <DarkModeSwitch size="lg" />
        <p className="hidden md:block text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-wide text-text shrink-0 border-b-2 border-text pb-0.5">
          {title}
        </p>

        <ul className="flex flex-row gap-4 items-center m-0 p-0">
          <li>
            <NavLink to="/" className={({ isActive }) => getLinkClass(isActive)}>
              {home}
            </NavLink>
          </li>
          <li>
            <NavLink to="/plakater" end={false} className={({ isActive }) => getLinkClass(isActive)}>
              {plakater}
            </NavLink>
          </li>
          <li>
            <NavLink to="/om-os" className={linkClass}>
              {omOs}
            </NavLink>
          </li>
          <li>
            <NavLink to="/kontakt" className={linkClass}>
              {kontakt}
            </NavLink>
          </li>
          {user && (
            <li>
              <span className="text-text text-sm normal-case">
                {[user.firstname, user.lastname].filter(Boolean).join(' ') || 'Bruger'}
              </span>
            </li>
          )}
          <li className="relative flex flex-col items-center">
            <NavLink
              to="/cart"
              className={({ isActive }) => `absolute bottom-full left-1/2 -translate-x-1/2 mb-1 ${getLinkClass(isActive)}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </NavLink>
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="uppercase text-label hover:text-text transition-colors text-sm whitespace-nowrap"
              >
                Log ud
              </button>
            ) : (
              <NavLink to="/login" className={({ isActive }) => getLinkClass(isActive)}>
                {logIn}
              </NavLink>
            )}
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default function NavBar(props: NavBarProps) {
  return <NavContent {...props} />
}