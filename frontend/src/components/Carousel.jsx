import { products } from '../data.js';
import { ArrowUpRight } from 'lucide-react';

export default function Carousel() {
  const duration = products.length * 2;

  return (
    <div className="relative w-full overflow-hidden py-5">
      <style>{`
        @keyframes svl-product-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .svl-product-track {
          display: flex;
          width: max-content;
          gap: 24px;
          animation: svl-product-marquee ${duration}s linear infinite;
          will-change: transform;
        }

        .svl-product-card {
          width: 270px;
          flex: 0 0 270px;
        }

        @media (max-width: 639px) {
          .svl-product-card {
            width: 225px;
            flex-basis: 225px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .svl-product-track {
            animation-duration: ${duration * 2}s;
          }
        }
      `}</style>

      <div className="svl-product-track">
        {[...products, ...products].map((p, i) => {
          const Icon = p.i;

          return (
            <article
              key={`${p.t}-${i}`}
              className="svl-product-card flex h-[420px] flex-col overflow-hidden rounded-2xl border border-[#d6a94d]/40 bg-[#091a2e] shadow-2xl"
            >
              <div className="group relative h-[225px] shrink-0 overflow-hidden bg-[#10243a]">
                <img
                  src={`/images/${p.img}.jpg`}
                  alt={p.t}
                  loading={i < products.length ? 'eager' : 'lazy'}
                  draggable="false"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={e => {
                    e.currentTarget.style.display = 'none';
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-transparent to-black/20" />

                <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#eeb84e]/50 bg-[#071426]/90 text-[#eeb84e] shadow-lg backdrop-blur">
                  <Icon size={25} />
                </div>

                <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-[#071426]/80 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur">
                  SVL Machines
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 text-white">
                <div className="mb-3 h-1 w-10 rounded-full bg-[#eeb84e]" />

                <h3 className="font-display text-lg font-extrabold leading-snug !text-white">
                  {p.t}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                  {p.d}
                </p>

                <a
                  href="#quote"
                  onClick={() => window.dispatchEvent(
                    new CustomEvent('prefill', { detail: p.t })
                  )}
                  className="mt-4 flex items-center justify-between rounded-lg border border-[#eeb84e]/50 bg-[#eeb84e] px-4 py-3 text-sm font-extrabold text-[#071426] transition hover:border-white hover:bg-white"
                >
                  Explore Category
                  <ArrowUpRight size={19} />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-6 text-center text-xs font-bold tracking-[0.2em] text-slate-500">
        AUTOMATIC MACHINERY SHOWCASE · {products.length} CATEGORIES
      </p>
    </div>
  );
}
