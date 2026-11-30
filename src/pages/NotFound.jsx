import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="py-10 text-center md:py-15">
      <h2 className="text-6xl font-bold text-brand md:text-7xl">404</h2>
      <p className="mb-6 text-muted">This page does not exist.</p>
      <Link to="/" className="rounded-field bg-brand px-6 py-3 font-semibold text-white">
        Go to Home
      </Link>
    </section>
  )
}

export default NotFound
