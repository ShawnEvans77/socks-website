import { useState } from 'react'
import { CheckIcon, CopyIcon, ShareIcon } from './Icons'

/** For phones and Macs: hand the download page to the phone's own share menu, or copy its address where there is none. */
export function ShareLink({ className = '' }: { className?: string }) {
  const [result, setResult] = useState<'copied' | 'failed' | null>(null)
  const link = `${location.origin}/download`
  const canShare = typeof navigator.share === 'function'

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setResult('copied')
      setTimeout(() => setResult(null), 2500)
    } catch {
      setResult('failed')
    }
  }

  async function send() {
    if (!canShare) return copy()
    try {
      await navigator.share({ title: 'Download Socks', url: link })
    } catch (error) {
      // Closing the share menu is a choice, not a mistake.
      if (!(error instanceof DOMException && error.name === 'AbortError')) await copy()
    }
  }

  return (
    <div className={className}>
      <button type="button" onClick={() => void send()} className="btn btn-go min-h-14 max-w-full px-5 text-lg whitespace-normal sm:min-h-16 sm:px-7 sm:text-xl">
        {result === 'copied' ? <CheckIcon /> : canShare ? <ShareIcon /> : <CopyIcon />}
        {result === 'copied' ? 'Link copied' : canShare ? 'Share the download link' : 'Copy the download link'}
      </button>
      <p role="status" className={result === 'failed' ? 'mt-4 text-base' : 'sr-only'}>
        {result === 'copied' && 'Link copied'}
        {result === 'failed' && <>The link couldn't be copied. On your Windows computer, go to <strong className="break-all">{link}</strong></>}
      </p>
    </div>
  )
}
