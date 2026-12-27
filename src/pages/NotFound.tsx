import { Link } from 'react-router'
import { Sock } from '../components/Sock'

export function NotFound() {
  return (
    <section className="mx-auto grid min-h-[60dvh] w-[min(1180px,100%-40px)] place-content-center justify-items-center py-16 text-center">
      <title>Page not found | Socks</title>
      <Sock name="thick" size={120} />
      <h1 className="mt-6 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-[-0.025em]">This page doesn't exist</h1>
      <p className="mt-4 text-xl text-ink-2">Check the address, or start from the home page.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn btn-go">Go to the home page</Link>
        <Link to="/download" className="btn">Download Socks</Link>
      </div>
    </section>
  )
}
