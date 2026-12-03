import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  ['Home', '#top'],
  ['About Us', '#about'],
  ['Products', '#products'],
  ['Accessories & Attachments', '#accessories'],
  ['Components & Spare Parts', '#spare-parts'],
  ['Materials', '#materials'],
  ['How We Work', '#process'],
  ['Contact Us', '#contact']
];

function BrandMark() {
  return (
    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
      <svg viewBox="0 0 52 52" fill="none" className="h-full w-full">
        <path d="M26 2.5 47.5 14.8v22.4L26 49.5 4.5 37.2V14.8L26 2.5Z"
          stroke="#D9A441" strokeWidth="1.7" />
        <path d="M26 8 42.5 17.5v17L26 44 9.5 34.5v-17L26 8Z"
          stroke="#D9A441" strokeOpacity=".35" />
        <path d="M34.5 17H21.8c-4.2 0-6.8 2.1-6.8 5.5 0 3.1 2.2 4.7 6.5 5.5l8.7 1.6c2.2.4 3.3 1.2 3.3 2.5 0 1.5-1.3 2.4-3.8 2.4H16"
          stroke="#F5C56B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M37 17v17" stroke="#F5C56B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#D9A441]/30 bg-[#071426]/95 text-white shadow-[0_8px_30px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <nav className="mx-auto flex min-h-[84px] max-w-[1600px] items-center justify-between gap-5 px-4 sm:px-6 xl:px-10">

        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3"
          aria-label="SVL Machines home"
        >
          <BrandMark />
          <span className="flex flex-col justify-center">
            <span className="whitespace-nowrap text-[21px] font-black leading-none tracking-[0.11em] text-white sm:text-[23px]">
              SVL <span className="text-[#E8B653]">MACHINES</span>
            </span>
            <span className="mt-2 whitespace-nowrap text-[8px] font-bold uppercase tracking-[0.23em] text-slate-400 sm:text-[9px]">
              Sourcing <span className="px-1 text-[#D9A441]">·</span>
              Import <span className="px-1 text-[#D9A441]">·</span>
              Export
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-3 2xl:flex">
          {links.map(([name, href]) => (
            <li key={href}>
              <a
                href={href}
                className={`group relative whitespace-nowrap rounded-md px-2 py-3 transition-all duration-200 ${
                  name === 'Contact Us'
                    ? 'text-[14px] font-extrabold tracking-wide text-[#E8B653] hover:bg-[#E8B653]/10'
                    : 'text-[11px] font-semibold tracking-wide text-slate-300 hover:text-white'
                }`}
              >
                {name}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#E8B653] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#quote"
          className="hidden shrink-0 items-center gap-2 rounded-md border border-[#E8B653] bg-gradient-to-r from-[#E8B653] to-[#C58A2B] px-4 py-3 text-xs font-extrabold tracking-wide text-[#071426] shadow-lg shadow-[#D9A441]/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:from-white hover:to-white 2xl:flex"
        >
          Request a Quote <ArrowUpRight size={16} />
        </a>

        <button
          className="flex items-center justify-center rounded-md border border-[#D9A441]/50 bg-white/5 p-2.5 text-[#E8B653] transition hover:bg-[#D9A441]/15 2xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-[#D9A441]/20 bg-[#071426] px-5 pb-7 pt-3 2xl:hidden">
          <div className="mx-auto max-w-2xl">
            {links.map(([name, href], index) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-white/[0.08] py-4 transition hover:pl-2 ${
                  name === 'Contact Us'
                    ? 'text-lg font-extrabold text-[#E8B653]'
                    : 'text-sm font-semibold text-slate-200 hover:text-[#E8B653]'
                }`}
              >
                <span>{name}</span>
                <span className="text-xs text-[#D9A441]">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
            <a
              href="#quote"
              onClick={() => setOpen(false)}
              className="mt-6 flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#E8B653] to-[#C58A2B] px-5 py-3.5 text-sm font-extrabold text-[#071426] transition hover:from-white hover:to-white"
            >
              Request a Quote <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
