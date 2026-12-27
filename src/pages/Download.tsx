import { AnimatePresence, motion } from 'motion/react'
import { useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { CheckIcon, CopyIcon, DownloadIcon, GitHubIcon } from '../components/Icons'
import { Inline } from '../components/Inline'
import { ShareLink } from '../components/ShareLink'
import { Sock } from '../components/Sock'
import { isWindows } from '../lib/device'
import {
  REPO,
  changes,
  latestUrl,
  longDate,
  megabytes,
  startDownload,
  useLatestRelease,
  type AssetName,
  type Release,
} from '../lib/release'

const EASE = [0.22, 1, 0.36, 1] as const

type Choice = 'setup' | 'zip' | 'code'

const OPTIONS: { id: Choice; title: string; file?: AssetName; pick: string; yarn: number }[] = [
  { id: 'setup', title: 'Installer', file: 'SocksSetup.exe', pick: "Not sure? Pick this one. It puts Socks right in your Start menu.", yarn: 0 },
  { id: 'zip', title: 'Portable folder', file: 'Socks.zip', pick: "For when you'd rather not install anything.", yarn: 1 },
  { id: 'code', title: 'From the code', pick: "For the nerds who want to read or change Socks. You'll need Python.", yarn: 3 },
]

export function Download() {
  const state = useLatestRelease()
  const release = state.status === 'ready' ? state.release : null
  const started = (useLocation().state as { started?: AssetName } | null)?.started
  const [choice, setChoice] = useState<Choice>(started === 'Socks.zip' ? 'zip' : 'setup')
  const [downloaded, setDownloaded] = useState<AssetName | undefined>(started)

  function get(name: AssetName) {
    startDownload(release?.assets[name]?.url ?? latestUrl(name))
    setDownloaded(name)
  }

  return (
    <div className="mx-auto w-[min(1180px,100%-40px)] pt-12 sm:pt-16">
      <title>Download Socks</title>
      <h1 className="font-display text-[clamp(2.75rem,6.4vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
        Download Socks
      </h1>
      <p className="mt-4 min-h-[1.5em] text-xl text-ink-2">
        {release && <>Version {release.version}, out {longDate(release.date)}. For Windows 10 and 11.</>}
        {state.status === 'failed' && 'For Windows 10 and 11. The buttons get the newest version.'}
      </p>

      {!isWindows() && (
        <div className="mt-6 max-w-[44rem]">
          <p className="rounded-panel bg-cream px-5 py-4 font-semibold text-gold-ink">
            Socks runs on Windows. Send yourself this page, then open it on a Windows computer.
          </p>
          <ShareLink className="mt-5" />
        </div>
      )}

      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[400px_1fr]">
        <div role="radiogroup" aria-label="How to get Socks" className="grid min-w-0 gap-3">
          {OPTIONS.map((option) => {
            const asset = option.file && release?.assets[option.file]
            const on = choice === option.id
            return (
              <label
                key={option.id}
                className={`group relative grid cursor-pointer grid-cols-[52px_1fr_auto] items-center gap-4 rounded-card border-2 p-5 text-left transition-[border-color,translate,box-shadow] duration-150 active:translate-y-0.5 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-[var(--focus)] ${
                  on ? 'border-maroon bg-card shadow-[0_4px_0_var(--maroon-deep)]' : 'border-line bg-card/60 shadow-[0_4px_0_var(--ledge)] hover:border-[color-mix(in_oklab,var(--maroon-ink)_40%,var(--line))]'
                }`}
              >
                <input
                  type="radio"
                  name="copy"
                  value={option.id}
                  checked={on}
                  onChange={() => setChoice(option.id)}
                  className="sr-only"
                />
                <Sock
                  name={option.title}
                  yarn={option.yarn}
                  pattern={option.yarn}
                  size={52}
                  className={`origin-[50%_0] transition-[rotate] duration-500 ease-spring ${on ? 'rotate-[-8deg]' : 'group-hover:rotate-[-8deg]'}`}
                />
                <span>
                  <span className="block font-display text-2xl leading-tight font-bold">{option.title}</span>
                  <span className="mt-1 block text-base text-ink-2">
                    {option.file
                      ? <>{option.file}{asset && <>, {megabytes(asset.size)}</>}</>
                      : 'git and Python'}
                  </span>
                </span>
                <span
                  className={`grid size-8 place-items-center rounded-full border-2 transition-colors duration-150 ${
                    on ? 'border-maroon bg-maroon text-on-maroon' : 'border-edge'
                  }`}
                  aria-hidden="true"
                >
                  {on && <CheckIcon width="1.1em" height="1.1em" strokeWidth={3} />}
                </span>
              </label>
            )
          })}
          <p className="mt-3 px-1 text-base text-ink-2">
            The installer and the portable folder are the same app. Both come with Socks and Socks Command Line.
          </p>
        </div>

        <div className="relative min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={choice}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="rounded-card border-2 border-line bg-card p-6 sm:p-10"
            >
              {choice === 'setup' && <Setup release={release} downloaded={downloaded === 'SocksSetup.exe'} onGet={() => get('SocksSetup.exe')} />}
              {choice === 'zip' && <Zip release={release} downloaded={downloaded === 'Socks.zip'} onGet={() => get('Socks.zip')} />}
              {choice === 'code' && <Code />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {release && <WhatsNew release={release} />}
      <Files />
    </div>
  )
}

function Panel({ option, pick, children }: { option: Choice; pick?: string; children: ReactNode }) {
  const title = OPTIONS.find((o) => o.id === option)!
  return (
    <>
      <h2 className="text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold tracking-[-0.025em]">{title.title}</h2>
      <p className="mt-2 text-lg text-ink-2">{pick ?? title.pick}</p>
      {children}
    </>
  )
}

function GetButton({ name, release, downloaded, onGet }: { name: AssetName; release: Release | null; downloaded: boolean; onGet: () => void }) {
  const asset = release?.assets[name]
  return (
    <div className="mt-8">
      {asset && <span className="sr-only">{megabytes(asset.size)}</span>}
      <button type="button" onClick={onGet} className="btn btn-go min-h-16 max-w-full px-5 text-lg whitespace-normal sm:px-7 sm:text-xl">
        <DownloadIcon />
        Download {name}
      </button>
      <AnimatePresence>
        {downloaded && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
            role="status"
          >
            <span className="mt-5 flex items-center gap-3 rounded-panel bg-cream px-4 py-3 font-semibold text-gold-ink">
              <Sock name="gold" yarn={1} pattern={3} size={36} className="animate-[sock-land_900ms_both]" />
              <span>
                {name} is downloading. When it's done, follow the steps below.{' '}
                <button type="button" onClick={onGet} className="underline underline-offset-4">Try again</button>
              </span>
            </span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function Steps({ children }: { children: ReactNode }) {
  return <ol className="mt-10 grid gap-6 [counter-reset:step]">{children}</ol>
}

function StepItem({ children }: { children: ReactNode }) {
  return (
    <li className="grid grid-cols-[44px_1fr] gap-4 [counter-increment:step] before:grid before:size-11 before:place-items-center before:rounded-full before:bg-blush before:font-display before:text-xl before:font-bold before:text-maroon-ink before:content-[counter(step)]">
      <div className="min-w-0 pt-2">{children}</div>
    </li>
  )
}

/** A drawing of the blue box Windows shows for programs without a paid certificate, with the two places to press. */
function Protected() {
  return (
    <div aria-hidden="true" className="mt-4 w-full max-w-[26rem] overflow-hidden rounded-small bg-[#1f5fa8] p-5 text-white shadow-float">
      <p className="text-xl font-semibold">Windows protected your PC</p>
      <p className="mt-2 text-sm opacity-85">Microsoft Defender SmartScreen prevented an unrecognized app from starting.</p>
      <p className="mt-3 text-sm font-semibold underline decoration-gold decoration-2 underline-offset-4">More info</p>
      <div className="mt-5 flex justify-end gap-2 text-sm">
        <span className="rounded-sm border-2 border-gold bg-white/10 px-4 py-1.5 font-semibold">Run anyway</span>
        <span className="rounded-sm bg-white/10 px-4 py-1.5 opacity-80">Don't run</span>
      </div>
    </div>
  )
}

function Setup({ release, downloaded, onGet }: { release: Release | null; downloaded: boolean; onGet: () => void }) {
  return (
    <Panel option="setup">
      <GetButton name="SocksSetup.exe" release={release} downloaded={downloaded} onGet={onGet} />
      <Steps>
        <StepItem>Open <strong>SocksSetup.exe</strong> from your downloads.</StepItem>
        <StepItem>
          If Windows shows a blue <strong>Windows protected your PC</strong> box, press <strong>More info</strong>, then{' '}
          <strong>Run anyway</strong>. Windows shows it because Socks doesn't have a paid certificate.
          <Protected />
        </StepItem>
        <StepItem>Press <strong>Install</strong>, then <strong>Finish</strong>, and Socks opens. You don't need an administrator password.</StepItem>
        <StepItem>Press <strong>start</strong>, then <strong>add employee</strong>, and type your name, EMPLID and schedule.</StepItem>
      </Steps>
    </Panel>
  )
}

function Zip({ release, downloaded, onGet }: { release: Release | null; downloaded: boolean; onGet: () => void }) {
  return (
    <Panel option="zip">
      <GetButton name="Socks.zip" release={release} downloaded={downloaded} onGet={onGet} />
      <Steps>
        <StepItem>Right-click <strong>Socks.zip</strong> and press <strong>Extract All</strong>. Unzip the whole folder, not only one file.</StepItem>
        <StepItem>Open <strong>Socks.exe</strong> for the app in its own window, or <strong>SocksCmd.exe</strong> for the command line.</StepItem>
        <StepItem>Press <strong>start</strong>, then <strong>add employee</strong>, and type your name, EMPLID and schedule.</StepItem>
      </Steps>
    </Panel>
  )
}

function Command({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-panel bg-[#1d0b13] py-2 pr-2 pl-5 font-mono text-[0.9375rem] text-[#ecdde2]">
      <code className="min-w-0 flex-1 overflow-x-auto py-2 whitespace-pre">{text}</code>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard.writeText(text).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 1600)
          })
        }}
        aria-label={copied ? 'Copied' : `Copy ${text}`}
        className="grid size-11 flex-none place-items-center rounded-small transition-colors duration-150 hover:bg-white/10"
      >
        {copied ? <CheckIcon className="text-gold" /> : <CopyIcon />}
      </button>
    </div>
  )
}

function Code() {
  return (
    <Panel option="code">
      <a href={REPO} className="btn btn-go mt-8 min-h-16 px-7 text-xl">
        <GitHubIcon /> Open on GitHub
      </a>
      <Steps>
        <StepItem>
          Install <a href="https://git-scm.com" className="font-semibold text-maroon-ink underline underline-offset-4">Git</a> and{' '}
          <a href="https://www.python.org/downloads/" className="font-semibold text-maroon-ink underline underline-offset-4">Python</a>. Socks is tested with Python 3.14.
        </StepItem>
        <StepItem>
          Get the code and what it needs:
          <div className="mt-3 grid min-w-0 gap-2">
            <Command text="git clone https://github.com/ShawnEvans77/Socks" />
            <Command text="cd Socks" />
            <Command text="py -m pip install -r requirements.txt" />
          </div>
        </StepItem>
        <StepItem>
          Open it in your browser, or use <code className="rounded-md bg-quiet px-1.5 py-0.5">py -m app.menu</code> for the command line:
          <div className="mt-3"><Command text="py -m web" /></div>
        </StepItem>
      </Steps>
    </Panel>
  )
}

function WhatsNew({ release }: { release: Release }) {
  const [latest, ...older] = changes(release.notes)
  if (!latest) return null
  return (
    <section className="mt-24 grid gap-x-12 gap-y-6 lg:grid-cols-[400px_1fr]">
      <div>
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.025em]">What's new in {latest.version}</h2>
        <a href={release.page} className="mt-4 inline-block font-semibold text-maroon-ink underline underline-offset-4">
          Release notes on GitHub
        </a>
      </div>
      <div>
        <ul className="grid gap-3">
          {latest.items.map((item) => (
            <li key={item} className="rounded-panel border-2 border-line bg-card px-5 py-4"><Inline text={item} /></li>
          ))}
        </ul>
        {older.length > 0 && (
          <details className="group mt-6">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-maroon-ink [&::-webkit-details-marker]:hidden">
              <span className="inline-block transition-transform duration-200 group-open:rotate-90">›</span>
              Earlier versions
            </summary>
            <div className="mt-4 grid gap-8">
              {older.map((version) => (
                <div key={version.version}>
                  <h3 className="text-2xl">{version.version}</h3>
                  <ul className="mt-3 grid list-disc gap-2 pl-6 text-ink-2 marker:text-maroon-ink">
                    {version.items.map((item) => <li key={item}><Inline text={item} /></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        )}
      </div>
    </section>
  )
}

function Files() {
  const rows = [
    ['Timesheets', 'Documents\\Socks Timesheets'],
    ['Employees, pay periods and days off', '%LOCALAPPDATA%\\Socks\\socks.db'],
  ]
  return (
    <section className="mt-24 grid gap-x-12 gap-y-6 lg:grid-cols-[400px_1fr]">
      <div>
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.025em]">Where your files are</h2>
        <p className="mt-4 text-ink-2">
          Everything stays on your computer. Updating or even uninstalling Socks keeps your data and timesheets.
        </p>
      </div>
      <dl className="grid gap-3 self-start">
        {rows.map(([what, where]) => (
          <div key={what} className="grid gap-1 rounded-panel border-2 border-line bg-card px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
            <dt className="font-semibold">{what}</dt>
            <dd className="font-mono text-[0.9375rem] break-all text-ink-2">{where}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
