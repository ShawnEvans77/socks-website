import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Band } from '../components/Band'
import { GetSocks } from '../components/Get'
import { Orbit } from '../components/Orbit'
import { Sock } from '../components/Sock'
import { Zoom } from '../components/Zoom'
import { currentPeriod } from '../lib/period'
import { readDay, sayHours, type Times } from '../lib/time'

const EASE = [0.22, 1, 0.36, 1] as const

export function Home() {
  return (
    <>
      <Hero />
      {/* Above the hero, so its big outer ring runs on behind them instead of being cut off. */}
      <div className="relative z-10">
        <Steps />
        <TimeDemo />
        <Cases />
        <TwoWays />
        <Yours />
        <Closing />
      </div>
    </>
  )
}

function Hero() {
  const period = currentPeriod()
  return (
    <div className="overflow-x-clip">
    <section className="mx-auto grid w-[min(1180px,100%-40px)] items-center gap-x-12 gap-y-4 pt-4 pb-16 sm:gap-y-6 sm:pt-8 lg:min-h-[calc(100dvh-72px)] lg:grid-cols-[1fr_1fr] lg:pt-0">
      <div className="relative z-10 order-2 lg:order-1">
        <h1 className="font-display text-[min(8.4vw,2.75rem)] lg:text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
          automatic timesheet generator
        </h1>
        <p className="mt-4 max-w-[34rem] text-lg leading-normal text-ink-2 sm:mt-6 sm:text-[1.375rem] sm:leading-[inherit]">
          socks is an app that automatically fills in Brooklyn College timesheets for part-time college assistants.
          what used to take minutes now takes seconds!
        </p>
        <GetSocks className="mt-6 sm:mt-10">
          <Link to="/download" className="btn min-h-14 px-6 text-lg sm:min-h-16">Other ways to get it</Link>
        </GetSocks>
      </div>
      {/* Takes the height the text and buttons leave free, so the download buttons fit on the first screen of a phone. */}
      <div className="order-1 mx-auto w-[clamp(150px,100svh-470px,min(72vw,560px))] lg:order-2 lg:w-[min(100%,560px)]">
        <div className="logo">
          <Orbit ref={null} start={period?.start} />
          <Sock name="thick" className="logo-sock" />
          <p className="logo-word" aria-hidden="true">socks</p>
        </div>
      </div>
    </section>
    </div>
  )
}

/* ---------- How a timesheet gets made. The order is real, so the steps are numbered. ---------- */

const STEPS = [
  {
    title: 'Add yourself once',
    text: 'Type your name, EMPLID, hourly pay and department, then click the days you work and type your hours. You only ever do this once.',
    shot: '/shots/schedule.webp',
    alt: 'Adding a weekly schedule in Socks',
  },
  {
    title: 'Answer one question',
    text: 'Did anything change? If you worked your usual hours, press no. If not, press yes and click the days that were different.',
    shot: '/shots/timesheet.webp',
    alt: 'Socks asking "Did anything change?"',
  },
  {
    title: 'Hand it in',
    text: 'Socks fills in the real timesheet PDF and tells you your hours for each week, when it is due and when you get paid.',
    shot: '/shots/result.webp',
    alt: 'A finished timesheet with 28 hours, its due date and payday',
  },
]

function Shot({ src, alt }: { src: string; alt: string }) {
  return <Zoom src={src} alt={alt} />
}

function Steps() {
  return (
    <section id="how" className="mx-auto w-[min(1180px,100%-40px)] py-16">
      <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-[-0.025em]">How it works</h2>
      <ol className="mt-14 grid gap-20 lg:gap-28">
        {STEPS.map((step, n) => (
          <motion.li
            key={step.title}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className={`grid grid-cols-[auto_1fr] gap-x-5 ${n % 2 ? 'lg:order-2' : ''}`}>
              <span
                className="grid size-14 place-items-center rounded-full bg-maroon font-display text-2xl font-bold text-on-maroon"
                aria-hidden="true"
              >
                {n + 1}
              </span>
              <div>
                <h3 className="pt-2.5 text-[2rem]">{step.title}</h3>
                <p className="mt-3 max-w-[30rem] text-lg text-ink-2">{step.text}</p>
              </div>
            </div>
            <Zoom src={step.shot} alt={step.alt} crop />
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

/* ---------- The real time reader from the app, to try here. ---------- */

function TimeDemo() {
  const [times, setTimes] = useState<[string, string]>(['930', '2:15p'])
  const day = readDay([times[0], times[1], '', ''] as Times)
  const wrong = day.problems.find((problem) => !problem.empty)
  const field = 'mt-2 block w-full min-h-[60px] rounded-m border-2 bg-card px-4 font-display text-2xl font-semibold transition-colors duration-150 focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2'
  const edge = (at: number) => (day.problems.some((p) => p.at === at && !p.empty) ? 'border-[var(--error)]' : 'border-line focus:border-maroon')
  return (
    <section className="mx-auto w-[min(1180px,100%-40px)] py-16">
      <div className="grid items-center gap-10 rounded-l bg-card p-6 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:p-14">
        <div>
          <h2 className="text-[clamp(2rem,4.4vw,3.25rem)] font-extrabold tracking-[-0.025em]">calculating your hours has never been easier!</h2>
          <p className="mt-4 max-w-[30rem] text-ink-2">
            now, you won't have to worry about messing up your math!
          </p>
          <div className="mt-8 grid max-w-[30rem] grid-cols-2 gap-4">
            {(['Start time', 'End time'] as const).map((label, at) => (
              <label key={label} className="font-semibold">
                {label}
                <input
                  value={times[at]}
                  onChange={(event) => setTimes((old) => (at ? [old[0], event.target.value] : [event.target.value, old[1]]))}
                  className={`${field} ${edge(at)}`}
                  autoComplete="off"
                  spellCheck={false}
                />
              </label>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-l bg-maroon text-on-maroon shadow-[0_6px_0_var(--maroon-deep)]">
          <div className="knit h-[57px]" aria-hidden="true" />
          <div className="relative min-h-[230px] p-8 sm:p-10" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              {wrong ? (
                <motion.p
                  key="wrong"
                  className="max-w-[22rem] font-display text-2xl leading-snug font-semibold"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  {wrong.text}
                </motion.p>
              ) : day.problem ? (
                <motion.p key="empty" className="font-display text-2xl font-semibold opacity-80" exit={{ opacity: 0 }}>
                  {day.problem.text}
                </motion.p>
              ) : (
                <motion.div
                  key={day.hours}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <p className="flex items-baseline gap-3 font-display">
                    <span className="text-[clamp(4.5rem,10vw,7.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">{day.hours}</span>
                    <span className="text-3xl font-bold">{day.hours === 1 ? 'hour' : 'hours'}</span>
                  </p>
                  <p className="mt-4 text-xl font-semibold">{day.shown[0]} to {day.shown[1]}</p>
                </motion.div>
              )}
            </AnimatePresence>
            <Sock name="dots" yarn={1} pattern={1} size={120} className="swing absolute right-6 bottom-0 translate-y-6 opacity-95" />
          </div>
        </div>
      </div>
      <p className="sr-only">{!day.problem && sayHours(day.hours)}</p>
    </section>
  )
}

/* ---------- Who it is for, and what each kind of pay period takes. ---------- */

const CASES = [
  { when: 'you have no changes in your hours?', then: <>Press <b>no</b> and you're done. Socks uses your saved schedule.</> },
  { when: 'you missed a day?', then: <>Click the day and press <b>Missed it</b>. Work two shifts that day? You can miss just one of them.</> },
  { when: 'you worked different hours?', then: <>Press <b>Different hours</b>, or type your hours on a day you're usually off.</> },
  { when: 'the college was closed?', then: <>Nothing to do. Socks already ships with the college's closed days as days off and leaves them off your timesheet.</> },
  { when: 'your office is closed on another day?', then: <>Add it under <b>Days off</b> before you make that pay period's timesheet, so Socks knows not to count it. It's best to set these up a few days ahead.</> },
]

/** Three socks on a line, the way the app hangs them from its header. */
function Line() {
  return (
    <div className="relative mt-12 hidden h-44 lg:block" aria-hidden="true">
      <svg className="absolute inset-x-0 top-0 h-6 w-full" viewBox="0 0 400 24" preserveAspectRatio="none">
        <path d="M0 2Q200 26 400 2" fill="none" stroke="var(--line)" strokeWidth="3" />
      </svg>
      {[
        { left: '14%', drop: 30, yarn: 0, pattern: 0, delay: '0s' },
        { left: '44%', drop: 62, yarn: 1, pattern: 3, delay: '-1.3s' },
        { left: '74%', drop: 26, yarn: 2, pattern: 1, delay: '-2.6s' },
      ].map((sock) => (
        <span key={sock.left} className="swing absolute top-2.5 flex flex-col items-center" style={{ left: sock.left, animationDelay: sock.delay }}>
          <i className="block w-0.5 bg-line" style={{ height: sock.drop }} />
          <Sock name={sock.left} yarn={sock.yarn} pattern={sock.pattern} size={76} className="-mt-1" />
        </span>
      ))}
    </div>
  )
}

function Cases() {
  return (
    <section id="who" className="mx-auto w-[min(1180px,100%-40px)] py-16">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-[-0.025em]">
            built with love for college assistants
          </h2>
          <p className="mt-5 max-w-[28rem] text-xl text-ink-2">
            if you work hourly at Brooklyn College and hand in a timesheet every two weeks, socks is the application for you!
          </p>
          <Line />
        </div>
        <dl className="grid content-center gap-10">
          {CASES.map((item, n) => (
            <motion.div
              key={item.when}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: EASE, delay: n * 0.05 }}
            >
              <dt className="font-display text-[1.875rem] leading-tight font-bold tracking-[-0.015em]">{item.when}</dt>
              <dd className="mt-2 max-w-[34rem] text-lg text-ink-2 [&_b]:font-semibold [&_b]:text-ink">{item.then}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------- The window and the command line. ---------- */

const MENU = `  ══════════════════════════════════════
  SOCKS
  ══════════════════════════════════════
  1  Make a timesheet
  2  Employees, pay periods and days off
  3  Open my timesheets folder
  q  Quit

  ▶ Type a number and press Enter: 1

  ✔  34 hours  (week 1: 17, week 2: 17)
  ✔  Saved  →  Ada_Lovelace_Timesheet_24_2027.pdf
  ℹ  Timesheet is due on 01/25/2027. You will be paid on 02/18/2027.`

function TwoWays() {
  return (
    <section className="mx-auto w-[min(1180px,100%-40px)] py-16">
      <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-[-0.025em]">Window &amp; command line</h2>
      <p className="mt-5 max-w-[40rem] text-xl text-ink-2">
        Socks ships with both a CLI and a desktop app! Both make the same timesheets, so just pick whichever you
        prefer. Nerdier people will like the CLI more.
      </p>
      <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
        <figure className="min-w-0">
          <Shot src="/shots/home.webp" alt="The Socks start page, with the pay period and the start button" />
          <figcaption className="mt-4 font-display text-xl font-bold">Socks</figcaption>
        </figure>
        <figure className="min-w-0">
          <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-[20px] bg-[#1d0b13] p-6 font-mono text-[0.8125rem] leading-relaxed text-[#ecdde2] shadow-float sm:text-sm">
            <code>{MENU}</code>
          </pre>
          <figcaption className="mt-4 font-display text-xl font-bold">Socks Command Line</figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------- Where things live, and updates. ---------- */

function Yours() {
  const facts = [
    { title: 'easy-to-use', text: "This application is plug-and-play! Just download it, and you're good to go. Setup takes less than five minutes!" },
    { title: 'auto pay period detection', text: 'No more looking at a bulletin board to remind yourself when the next pay period is. Socks handles that.' },
    { title: 'auto updating', text: 'Updating is extremely easy! Socks tells you when an update has arrived, and with one button, you get it.' },
  ]
  return (
    <section className="mx-auto w-[min(1180px,100%-40px)] py-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <Shot src="/shots/gear.webp" alt="The gear menu in Socks showing a new version ready to install" />
        <dl className="grid gap-8">
          {facts.map((fact) => (
            <div key={fact.title}>
              <dt className="font-display text-[1.75rem] leading-tight font-bold tracking-[-0.015em]">{fact.title}</dt>
              <dd className="mt-2 text-ink-2">{fact.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section className="mx-auto grid w-[min(1180px,100%-40px)] justify-items-center py-20 text-center">
      <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-[-0.025em]">Ready to try it?</h2>
      <p className="mt-4 text-xl text-ink-2">Socks is free, for Windows 10 and 11.</p>
      <Link to="/download" className="band mt-8 w-[min(100%,480px)]" aria-label="Go to downloads">
        <Band label="download" length={520} />
      </Link>
    </section>
  )
}
