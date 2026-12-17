// The link preview picture, 1200 by 630. Open /og/ in the dev server and run `npm run og` to remake public/og.png.
import { createRoot } from 'react-dom/client'
import { Orbit } from './components/Orbit'
import { Sock } from './components/Sock'
import './index.css'

function Card() {
  return (
    <div className="relative flex h-[630px] w-[1200px] overflow-hidden bg-page text-ink [&_*]:animate-none!">
      <div className="z-10 flex w-[620px] flex-col justify-center pl-[72px]">
        <h1 className="font-display text-[88px] leading-[0.98] font-extrabold tracking-[-0.035em]">
          automatic timesheet generator
        </h1>
        <p className="mt-7 max-w-[470px] text-[28px] leading-snug text-ink-2">
          for part-time college assistants at Brooklyn College
        </p>
      </div>
      <div className="absolute top-[36px] right-[36px] w-[540px]">
        <div className="logo">
          <Orbit ref={null} />
          <Sock name="thick" className="logo-sock" />
          <p className="logo-word">socks</p>
        </div>
      </div>
      <div className="knit absolute inset-x-0 bottom-0 h-[34px] bg-[length:57px_34px]" />
    </div>
  )
}

document.body.style.margin = '0'
createRoot(document.getElementById('root')!).render(<Card />)
