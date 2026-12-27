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
      <title>Socks</title>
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
          Automatic timesheet generator
        </h1>
        <p className="mt-4 max-w-[34rem] text-lg leading-normal text-ink-2 sm:mt-6 sm:text-[1.375rem] sm:leading-[inherit]">
          Socks is an app that automatically fills in Brooklyn College timesheets for part-time college assistants.
          What used to take minutes now takes seconds!
        </p>
        <GetSocks className="mt-6 sm:mt-10">
          <Link to="/download" className="btn min-h-14 px-6 text-lg sm:min-h-16">Other ways to get it</Link>
        </GetSocks>
      </div>
      {/* Takes the height the text and buttons leave free, so the download buttons fit on the first screen of a phone. */}
      <div className="order-1 mx-auto w-[clamp(150px,100svh-470px,min(72vw,560px))] lg:order-2 lg:col-start-2 lg:row-start-1 lg:w-[min(100%,560px)]">
        <div className="logo">
          <Orbit ref={null} start={period?.start} />
          <Sock name="thick" className="logo-sock" />
          <p className="logo-word" aria-hidden="true">socks</p>
        </div>
      </div>
      {/* What all of it is for: a sheet Socks really filled in. It lies on the rings where there is room beside the text. */}
      <div className="relative z-10 order-3 mx-auto mt-8 w-[min(100%,340px)] rotate-3 lg:col-start-2 lg:row-start-1 lg:top-[236px] lg:mt-0 lg:mr-0 lg:w-[190px]">
        <Zoom
          src="/shots/sheet.webp"
          width={1100}
          height={1424}
          alt="A Brooklyn College timesheet filled in by Socks, with 27 hours over two weeks"
          className="rounded-small! bg-white!"
        />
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
    height: 1180,
    alt: 'Adding a weekly schedule in Socks',
  },
  {
    title: 'Answer one question',
    text: 'Did anything change? If you worked your usual hours, press no. If not, press yes and click the days that were different.',
    shot: '/shots/timesheet.webp',
    height: 790,
    alt: 'Socks asking "Did anything change?"',
  },
  {
    title: 'Hand it in',
    text: 'Socks fills in the real timesheet PDF and tells you your hours for each week, when it is due and when you get paid.',
    shot: '/shots/result.webp',
    height: 810,
    alt: 'A finished timesheet with 28 hours, its due date and payday',
  },
]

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
            <Zoom src={step.shot} width={1280} height={step.height} alt={step.alt} crop="aspect-[16/10]" />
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
  const field = 'mt-2 block w-full min-h-[60px] rounded-panel border-2 bg-card px-4 font-display text-2xl font-semibold transition-colors duration-150 focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2'
  const edge = (at: number) => (day.problems.some((p) => p.at === at && !p.empty) ? 'border-[var(--error)]' : 'border-edge focus:border-maroon')
  return (
    <section className="mx-auto w-[min(1180px,100%-40px)] py-16">
      <div className="grid items-center gap-10 rounded-card bg-card p-6 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:p-14">
        <div>
          <h2 className="text-[clamp(2rem,4.4vw,3.25rem)] font-extrabold tracking-[-0.025em]">Socks does the math</h2>
          <p className="mt-4 max-w-[30rem] text-ink-2">
            Type times the way you'd write them, such as 930, 2:15p or 2 PM. Socks works out the hours.
          </p>
          <div className="mt-8 grid max-w-[30rem] grid-cols-2 gap-4">
            {(['Start time', 'End time'] as const).map((label, at) => (
              <label key={label} className="font-semibold">
                {label}
                <input
                  name={at ? 'end' : 'start'}
                  value={times[at]}
                  aria-invalid={day.problems.some((p) => p.at === at && !p.empty)}
                  aria-describedby="hours-answer"
                  onChange={(event) => setTimes((old) => (at ? [old[0], event.target.value] : [event.target.value, old[1]]))}
                  className={`${field} ${edge(at)}`}
                  autoComplete="off"
                  spellCheck={false}
                />
              </label>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-card bg-maroon text-on-maroon shadow-[0_6px_0_var(--maroon-deep)]">
          <div className="knit h-[57px]" aria-hidden="true" />
          <div id="hours-answer" className="relative min-h-[230px] p-8 sm:p-10" aria-live="polite">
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
  { when: 'No changes in your hours?', then: <>Press <b>no</b> and you're done. Socks uses your saved schedule.</> },
  { when: 'Missed a day?', then: <>Click the day and press <b>Missed it</b>. Work two shifts that day? You can miss just one of them.</> },
  { when: 'Worked different hours?', then: <>Press <b>Different hours</b>, or type your hours on a day you're usually off.</> },
  { when: 'Was the college closed?', then: <>Nothing to do. Socks already ships with the college's closed days as days off and leaves them off your timesheet.</> },
  { when: 'Is your office closed on another day?', then: <>Add it under <b>Days off</b> before you make that pay period's timesheet, so Socks knows not to count it. It's best to set these up a few days ahead.</> },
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
            Built with love for college assistants
          </h2>
          <p className="mt-5 max-w-[28rem] text-xl text-ink-2">
            If you work hourly at Brooklyn College and hand in a timesheet every two weeks, Socks is for you.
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

function TwoWays() {
  return (
    <section className="mx-auto w-[min(1180px,100%-40px)] py-16">
      <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-[-0.025em]">Window &amp; command line</h2>
      <p className="mt-5 max-w-[40rem] text-xl text-ink-2">
        Socks comes as a desktop app and a command line program. Both make the same timesheets, so pick whichever you
        prefer. Nerdier people will like the command line more.
      </p>
      <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
        <figure className="min-w-0">
          <Zoom src="/shots/home.webp" width={1280} height={860} alt="The Socks start page, with the pay period and the start button" />
          <figcaption className="mt-4 font-display text-xl font-bold">Socks</figcaption>
        </figure>
        <figure className="min-w-0">
          {/* As tall as the app window beside it, and the cut falls in the gap under "Work Days". */}
          <Zoom
            src="/shots/cli-timesheet.webp"
            width={1648}
            height={1760}
            alt="Socks Command Line making a timesheet: it asks for a name, finds the pay period, and saves the PDF"
            crop="aspect-[1.294]"
          />
          <figcaption className="mt-4 font-display text-xl font-bold">Socks Command Line</figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------- Where things live, and updates. ---------- */

function Yours() {
  const facts = [
    { title: 'Set up in under five minutes', text: 'Download Socks, open it and add yourself. Your schedule is saved for every timesheet after that.' },
    { title: 'It knows the pay period', text: 'No more looking at a bulletin board to see which pay period it is. Socks finds it for you.' },
    { title: 'Update with one button', text: 'Socks tells you when a new version is out, and one button installs it.' },
    { title: 'Private', text: 'Everything you type is saved on your computer. Socks only goes online to look for updates.' },
  ]
  return (
    <section className="mx-auto w-[min(1180px,100%-40px)] py-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <Zoom src="/shots/gear.webp" width={1280} height={860} alt="Settings in Socks, with a new version ready to install" />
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
