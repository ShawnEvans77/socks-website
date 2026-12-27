import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { isWindows } from '../lib/device'
import { latestUrl, megabytes, startDownload, useLatestRelease, type AssetName } from '../lib/release'
import { DownloadIcon } from './Icons'
import { ShareLink } from './ShareLink'

/** Downloads the newest copy at once, then opens the download page at the next steps. */
export function useGet() {
  const navigate = useNavigate()
  const state = useLatestRelease()
  return {
    state,
    get(name: AssetName) {
      const asset = state.status === 'ready' ? state.release.assets[name] : undefined
      startDownload(asset?.url ?? latestUrl(name))
      navigate('/download', { state: { started: name } })
    },
  }
}

export function GetSocks({ className = '', children }: { className?: string; children?: ReactNode }) {
  const { state, get } = useGet()
  const release = state.status === 'ready' ? state.release : null
  const setup = release?.assets['SocksSetup.exe']
  const windows = isWindows()
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-x-4 gap-y-3">
        {windows ? (
          <button type="button" onClick={() => get('SocksSetup.exe')} className="btn btn-go min-h-14 max-w-full px-5 text-lg whitespace-normal sm:min-h-16 sm:px-7 sm:text-xl">
            <DownloadIcon />
            Download for Windows
          </button>
        ) : <ShareLink />}
        {children}
      </div>
      <p className="mt-4 min-h-[1.5em] text-base text-ink-2">
        {!windows
          ? 'Socks is free and runs on Windows 10 and 11. Send yourself the link, then open it on a Windows computer.'
          : release
          ? <>Version {release.version}{setup && <>, {megabytes(setup.size)}</>}. Free, for Windows 10 and 11.</>
          : 'Free, for Windows 10 and 11.'}
      </p>
      <p className="mt-1 text-base text-ink-2">Your EMPLID, pay and timesheets stay on your computer.</p>
    </div>
  )
}
