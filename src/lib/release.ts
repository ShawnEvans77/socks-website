import { useEffect, useState } from 'react'

export const REPO = 'https://github.com/ShawnEvans77/Socks'
const API = 'https://api.github.com/repos/ShawnEvans77/Socks/releases/latest'
const KEY = 'socks latest release'

export type AssetName = 'SocksSetup.exe' | 'Socks.zip'

export interface Asset {
  name: string
  size: number
  url: string
}

export interface Release {
  version: string
  tag: string
  date: Date
  page: string
  notes: string
  assets: Partial<Record<AssetName, Asset>>
}

/** GitHub always sends this link to the newest copy, so a download works before the API answers, or if it never does. */
export const latestUrl = (name: AssetName) => `${REPO}/releases/latest/download/${name}`

interface GitHubRelease {
  tag_name: string
  published_at: string
  html_url: string
  body: string | null
  assets: { name: string; size: number; browser_download_url: string }[]
}

function read(data: GitHubRelease): Release {
  const assets: Release['assets'] = {}
  for (const asset of data.assets) {
    if (asset.name === 'SocksSetup.exe' || asset.name === 'Socks.zip') {
      assets[asset.name] = { name: asset.name, size: asset.size, url: asset.browser_download_url }
    }
  }
  return {
    version: data.tag_name.replace(/^v/, ''),
    tag: data.tag_name,
    date: new Date(data.published_at),
    page: data.html_url,
    notes: data.body ?? '',
    assets,
  }
}

let pending: Promise<Release> | null = null

/** One request per visit. GitHub allows 60 an hour without a login, so the answer is kept for ten minutes. */
function fetchLatest(): Promise<Release> {
  pending ??= (async () => {
    const saved = sessionStorage.getItem(KEY)
    if (saved) {
      const { at, data } = JSON.parse(saved) as { at: number; data: GitHubRelease }
      if (Date.now() - at < 600_000) return read(data)
    }
    const response = await fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
    const data = (await response.json()) as GitHubRelease
    sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data }))
    return read(data)
  })().catch((error: unknown) => {
    pending = null
    throw error
  })
  return pending
}

export type ReleaseState =
  | { status: 'loading' }
  | { status: 'ready'; release: Release }
  | { status: 'failed' }

export function useLatestRelease(): ReleaseState {
  const [state, setState] = useState<ReleaseState>({ status: 'loading' })
  useEffect(() => {
    let live = true
    fetchLatest().then(
      (release) => live && setState({ status: 'ready', release }),
      () => live && setState({ status: 'failed' }),
    )
    return () => {
      live = false
    }
  }, [])
  return state
}

export const megabytes = (bytes: number) => `${Math.round(bytes / 1_000_000)} MB`

export const longDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

/** Download a file by sending the browser to it. GitHub serves it as an attachment, so the page stays. */
export function startDownload(url: string) {
  const link = document.createElement('a')
  link.href = url
  link.rel = 'noopener'
  document.body.append(link)
  link.click()
  link.remove()
}

/** The "What's new in X" parts of the notes, newest first. */
export function changes(notes: string) {
  return notes
    .split(/^## /m)
    .filter((part) => part.startsWith("What's new in "))
    .map((part) => {
      const [title = '', ...rest] = part.split('\n')
      const items = rest.join('\n').split(/^- /m).slice(1).map((item) => item.trim().replace(/\s*\n\s*/g, ' '))
      return { version: title.replace("What's new in ", '').trim(), items }
    })
}
