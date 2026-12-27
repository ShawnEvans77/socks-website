import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { REPO } from '../lib/release'
import { GitHubIcon, MoonIcon, SunIcon } from './Icons'
import { Sock } from './Sock'

const KEY = 'socks theme'

function useTheme() {
  const [dark, setDark] = useState(() => {
    const saved = document.documentElement.dataset.theme
    return saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  })
  function toggle() {
    const apply = () => {
      const next = !dark
      flushSync(() => setDark(next))
      document.documentElement.dataset.theme = next ? 'dark' : 'light'
      localStorage.setItem(KEY, next ? 'dark' : 'light')
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) apply()
    else document.startViewTransition(apply)
  }
  return [dark, toggle] as const
}

function Header() {
  const [dark, toggle] = useTheme()
  const { pathname } = useLocation()
  const home = pathname === '/'
  const link = 'hidden sm:flex items-center px-3.5 pt-1 border-b-[5px] border-transparent font-semibold whitespace-nowrap transition-colors duration-150 hover:border-white/45'
  return (
    <header className="sticky top-0 z-20 bg-cloth text-white [--focus:#fff]">
      <div className="mx-auto flex min-h-[72px] w-[min(1180px,100%-40px)] items-stretch gap-2">
        <Link to="/" className="group mr-auto flex items-center gap-2 font-display text-[1.75rem] leading-none font-extrabold tracking-[-0.02em]">
          <Sock name="thick" size={40} className="origin-[40%_0] transition-[rotate] duration-500 ease-spring group-hover:-rotate-[14deg]" />
          socks
        </Link>
        <nav className="flex items-stretch gap-1" aria-label="Main">
          <a href={home ? '#how' : '/#how'} className={link}>how it works</a>
          <a href={home ? '#who' : '/#who'} className={link}>who it's for</a>
          <NavLink
            to="/download"
            className={({ isActive }) =>
              `self-center ml-2 inline-flex min-h-11 items-center rounded-full px-4 font-bold whitespace-nowrap transition-colors duration-150 ${
                isActive ? 'bg-white/15 text-white' : 'bg-gold text-on-gold hover:bg-[color-mix(in_oklab,var(--gold)_86%,#fff)]'
              }`
            }
          >
            download
          </NavLink>
        </nav>
        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? 'Use light colors' : 'Use dark colors'}
          className="grid size-12 place-items-center self-center rounded-full transition-colors duration-150 hover:bg-white/15 focus-visible:outline-white focus-visible:-outline-offset-4"
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-24 bg-cloth text-white [--focus:#fff]">
      <div className="knit h-[34px] bg-[length:57px_34px]" aria-hidden="true" />
      <div className="mx-auto flex w-[min(1180px,100%-40px)] flex-wrap items-center justify-between gap-6 py-10">
        <p className="flex items-center gap-3 font-display text-xl font-bold">
          <Sock name="thick" size={36} />
          Made by Shawn Evans at Brooklyn College
        </p>
        <nav className="flex flex-wrap gap-x-6 font-semibold" aria-label="Footer">
          <Link to="/download" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Download</Link>
          <a href={`${REPO}/releases`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">All releases</a>
          <a href={REPO} className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
            <GitHubIcon /> Code on GitHub
          </a>
        </nav>
      </div>
    </footer>
  )
}

export function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="fixed -top-20 left-4 z-30 rounded-small bg-ink px-4 py-3 text-page [--focus:#fff] focus:top-3">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
