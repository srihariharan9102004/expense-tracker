import { Link, NavLink } from 'react-router-dom'

// NavLink gives us isActive, so the page we are on can be highlighted.
// On a phone the menu is a tab bar at the bottom of the screen (4 equal tabs).
// From md up it is a normal row of links inside the header.
function linkClass({ isActive }) {
  // text-xs on very small phones, so "Transactions" does not touch "Reports"
  const base = 'border-t-2 py-3.5 text-center text-xs min-[400px]:text-sm md:rounded-full md:border-0 md:px-4 md:py-2 md:text-base'
  const active = 'border-accent font-semibold text-accent md:bg-white/20 md:text-white'
  const idle = 'border-transparent text-white/70 hover:text-white'
  return `${base} ${isActive ? active : idle}`
}

function Header({ title, accent, month }) {
  return (
    <header className="flex items-center justify-between gap-3 bg-header px-4 py-3 text-white md:h-28 md:px-18 md:py-0">
      <Link to="/" className="text-xl font-bold tracking-tight whitespace-nowrap text-white md:text-3xl">
        {title}
        <span className="text-accent">{accent}</span>
      </Link>

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 bg-header shadow-[0_-2px_10px_rgba(0,0,0,0.25)] md:static md:flex md:gap-2 md:bg-transparent md:shadow-none">
        {/* "end" so Home is not active on every page that starts with "/" */}
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/transactions" className={linkClass}>Transactions</NavLink>
        <NavLink to="/reports" className={linkClass}>Reports</NavLink>
        <NavLink to="/add" className={linkClass}>Add</NavLink>
      </nav>

      <div className="rounded-full bg-month px-3 py-1.5 text-xs whitespace-nowrap md:px-5 md:py-3.5 md:text-lg">
        {month}
      </div>
    </header>
  )
}

export default Header
