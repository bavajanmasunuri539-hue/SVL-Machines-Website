import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ShieldCheck, Globe2, BadgeCheck, LocateFixed, ArrowRight, Ship, Factory, Truck, Headphones, Search, ClipboardCheck, PackageCheck, Instagram, Facebook, MessageCircle } from 'lucide-react';

import Navbar from '../components/Navbar.jsx';
import Carousel from '../components/Carousel.jsx';
import QuoteForm from '../components/QuoteForm.jsx';
import { services, steps, CONTACT } from '../data.js';

const fade = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65 }
};

const Head = ({ k, t, light = false }) => (
  <div className="mb-12 text-center">
    <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{k}</p>
    <h2 className={`mt-3 text-3xl font-extrabold sm:text-4xl ${light ? '!text-white' : 'text-navy'}`}>{t}</h2>
    <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gold" />
  </div>
);

function LocationMap() {
  const [visitorLocation, setVisitorLocation] = useState('');
  const [error, setError] = useState('');

  function locateVisitor() {
    if (!navigator.geolocation) {
      setError('Your browser does not support location detection.');
      return;
    }

    setError('');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setVisitorLocation(
          `https://www.google.com/maps/dir/${coords.latitude},${coords.longitude}/Bengaluru,Karnataka,India`
        );
      },
      () => setError('Location permission denied or unavailable. Please enable location access.'),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
      <div className="min-h-[350px] overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
        <iframe
          title="SVL Machines Bengaluru location"
          src="https://www.google.com/maps?q=Bengaluru%2C%20Karnataka%2C%20India&output=embed"
          className="h-[350px] w-full border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <div className="flex flex-col justify-center rounded-2xl bg-[#0b1b30] p-8 text-white shadow-xl">
        <MapPin className="h-10 w-10 text-gold" />
        <h3 className="mt-5 text-2xl font-bold !text-white">Find Your Route</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          SVL Machines, Bengaluru, Karnataka, India. Find directions from your current location.
        </p>
        <button
          onClick={locateVisitor}
          className="mt-7 flex items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 font-bold text-navy transition hover:bg-white"
        >
          <LocateFixed size={19} /> Find My Location
        </button>
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        {visitorLocation && (
          <a
            href={visitorLocation}
            target="_blank"
            rel="noreferrer"
            className="mt-4 text-center text-sm font-semibold text-gold underline"
          >
            Open Directions in Google Maps
          </a>
        )}
        <p className="mt-4 text-xs text-slate-400">
          Your location is accessed only with your permission.
        </p>
      </div>
    </div>
  );
}


const heroSlides = [
  {
    label: 'Global Machinery Solutions',
    title: 'SVL MACHINES',
    subtitle: 'Your Trusted Machinery Sourcing Partner',
    description: 'Explore, source and grow with machinery from around the world. We support equipment sourcing, import and export coordination, and procurement.',
    image: '/images/hero.jpg'
  },
  {
    label: 'Built for Every Project',
    title: 'HEAVY EQUIPMENT',
    subtitle: 'Powering Construction & Infrastructure',
    description: 'Explore sourcing options for construction machinery, earth-moving equipment and heavy-duty applications.',
    image: '/images/construction.jpg'
  },
  {
    label: 'Supporting Agriculture',
    title: 'AGRICULTURAL MACHINERY',
    subtitle: 'Equipment for Modern Farming',
    description: 'Discover machinery sourcing options for agricultural operations, farming and related applications.',
    image: '/images/agricultural.jpg'
  },
  {
    label: 'Industrial Solutions',
    title: 'INDUSTRIAL MACHINERY',
    subtitle: 'Supporting Manufacturing Needs',
    description: 'Explore industrial equipment options for workshops, manufacturing facilities and production requirements.',
    image: '/images/industrial.jpg'
  },
  {
    label: 'Connecting Businesses',
    title: 'GLOBAL SOURCING',
    subtitle: 'From Requirement to Procurement',
    description: 'Tell us what equipment you need. We help coordinate supplier sourcing, procurement and import-export requirements.',
    image: '/images/vehicles.jpg'
  }
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [aboutSlide, setAboutSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(current => (current + 1) % heroSlides.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setAboutSlide(current => (current + 1) % heroSlides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Navbar />

      <main>

        {/* PREMIUM AUTOMATIC HERO SLIDER */}
        <section
          id="top"
          className="relative flex min-h-[max(520px,70vh)] md:min-h-[85vh] items-center overflow-hidden bg-[#061326] bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url('${heroSlides[activeSlide].image}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#061326]/95 via-[#061326]/75 to-[#061326]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/70 via-transparent to-[#061326]/20" />

          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 lg:px-8 lg:py-36"
          >
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.4em] text-gold sm:text-sm">
                {heroSlides[activeSlide].label}
              </p>

              <h1 className="text-5xl font-black leading-[1.05] tracking-tight !text-white sm:text-7xl lg:text-8xl">
                {heroSlides[activeSlide].title}
              </h1>

              <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-gold sm:text-5xl">
                {heroSlides[activeSlide].subtitle}
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
                {heroSlides[activeSlide].description}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#products" className="btn btn-gold px-8 py-4">
                  Explore Our Categories <ArrowRight size={19} />
                </a>
                <a href="#quote" className="btn btn-ghost px-8 py-4">
                  Request a Quote
                </a>
              </div>
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => setActiveSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length)}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#071426]/60 text-2xl text-white transition hover:bg-gold hover:text-navy sm:left-7"
          >
            ?
          </button>

          <button
            type="button"
            onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#071426]/60 text-2xl text-white transition hover:bg-gold hover:text-navy sm:right-7"
          >
            ?
          </button>

          <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeSlide === index ? 'w-10 bg-gold' : 'w-2.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </section>

        {/* BUSINESS HIGHLIGHTS */}

        <section className="border-b border-white/10 bg-[#0b1b30]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 px-4 py-9 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              [Globe2, 'Global Reach', 'Supplier sourcing'],
              [Factory, 'Wide Selection', 'Multiple industries'],
              [Truck, 'Logistics Support', 'Delivery coordination'],
              [Headphones, 'Customer Focus', 'Personal assistance']
            ].map(([Icon, title, desc]) => (
              <div key={title} className="flex items-center gap-4">
                <Icon className="h-8 w-8 shrink-0 text-gold" />
                <div>
                  <h3 className="text-sm font-bold !text-white sm:text-base">{title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="overflow-hidden bg-steel">
          <div className="section">
            <Head k="Explore Our Range" t="Machinery for Every Industry" />
            <p className="mx-auto -mt-7 mb-10 max-w-2xl text-center text-sm leading-7 text-slate-600">
              Explore machinery categories across agriculture, construction,
              manufacturing, food processing, transport and more.
            </p>
            <Carousel />
          </div>
        </section>


        {/* SPECIALIZED PRODUCT CATEGORIES */}
        <section className="overflow-hidden bg-white">
          <div className="section">
            <Head k="More From SVL Machines" t="Specialized Product Categories" />

            <style>{`
              @keyframes svl-special-marquee {
                from { transform: translateX(0); }
                to { transform: translateX(-50%); }
              }

              .svl-special-track {
                display: flex;
                width: max-content;
                animation: svl-special-marquee 18s linear infinite;
                will-change: transform;
              }

              .svl-special-group {
                display: flex;
                flex-shrink: 0;
                gap: 28px;
                padding-right: 28px;
              }

              .svl-special-card {
                width: 340px;
                flex: 0 0 340px;
              }

              @media (max-width: 639px) {
                .svl-special-card {
                  width: 275px;
                  flex-basis: 275px;
                }
              }
            `}</style>

            <div className="w-full overflow-hidden py-5">
              <div className="svl-special-track">
                {[0, 1].map(loop => (
                  <div
                    key={loop}
                    className="svl-special-group"
                    aria-hidden={loop === 1 ? "true" : undefined}
                  >
                    {[
                      {
                        id: "accessories",
                        number: "01",
                        title: "Accessories & Attachments",
                        description: "Explore attachments and accessories for different machinery applications.",
                        image: "accessories",
                        alt: "Machinery accessories and attachments"
                      },
                      {
                        id: "spare-parts",
                        number: "02",
                        title: "Components & Spare Parts",
                        description: "Discuss component and spare-part sourcing based on your machine specifications.",
                        image: "parts",
                        alt: "Machinery components and spare parts"
                      },
                      {
                        id: "materials",
                        number: "03",
                        title: "Materials",
                        description: "Share your industrial material requirements, including type, grade, dimensions and quantity.",
                        image: "industrial",
                        alt: "Industrial materials and supplies"
                      }
                    ].map(category => (
                      <article
                        key={`${loop}-${category.id}`}
                        id={loop === 0 ? category.id : undefined}
                        className="svl-special-card scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg"
                      >
                        <div className="group h-52 overflow-hidden bg-slate-100">
                          <img
                            src={`/images/${category.image}.jpg`}
                            alt={category.alt}
                            loading="lazy"
                            draggable="false"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </div>

                        <div className="flex min-h-[230px] flex-col p-7">
                          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                            Category {category.number}
                          </p>
                          <h3 className="mt-3 text-xl font-extrabold text-navy">
                            {category.title}
                          </h3>
                          <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                            {category.description}
                          </p>
                          <a
                            href="#quote"
                            tabIndex={loop === 1 ? -1 : 0}
                            className="mt-6 inline-flex items-center gap-2 font-bold text-navy"
                          >
                            Enquire Now <ArrowRight size={17} />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-3 text-center text-xs font-bold tracking-[0.2em] text-slate-500">
              AUTOMATIC CATEGORY SHOWCASE ? 3 SPECIALIZED CATEGORIES
            </p>
          </div>
        </section>

        {/* ABOUT - PREMIUM INDUSTRIAL DESIGN */}
        <section id="about" className="relative isolate overflow-hidden bg-[#071426] text-white">
          <div
            className="absolute inset-0 -z-10 opacity-[0.13]"
            style={{
              backgroundImage: "url('/images/industrial.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#071426] via-[#0b2038]/95 to-[#071426]" />

          <div className="section grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">

            <motion.div
              {...fade}
              className="relative z-10"
            >
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#eeb84e]/30 bg-[#eeb84e]/10 px-5 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#eeb84e]" />
                <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#eeb84e]">
                  About SVL Machines
                </span>
              </div>

              <h2 className="font-display text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                The right machinery.
                <span className="mt-2 block text-[#eeb84e]">
                  The right connection.
                </span>
              </h2>

              <div className="mt-7 h-1 w-24 rounded-full bg-[#eeb84e]" />

              <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                SVL Machines is a Bengaluru-based machinery sourcing,
                import and export business. We help businesses identify
                equipment options and connect with suppliers across
                different industrial sectors.
              </p>

              <p className="mt-5 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
                From understanding your machinery requirements to supplier
                coordination and delivery arrangements, our focus is to make
                equipment procurement clearer and more convenient.
              </p>

              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {[
                  [ShieldCheck, 'Supplier sourcing', 'Procurement support'],
                  [Globe2, 'Import & export', 'Coordination assistance'],
                  [BadgeCheck, 'Equipment selection', 'Practical guidance']
                ].map(([Icon, title, subtitle]) => (
                  <div
                    key={title}
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#eeb84e]/60 hover:bg-[#eeb84e]/10"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#eeb84e]/30 bg-[#eeb84e]/10 text-[#eeb84e] transition group-hover:bg-[#eeb84e] group-hover:text-[#071426]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block text-sm font-extrabold text-white">
                        {title}
                      </span>
                      <span className="mt-1 block text-xs text-slate-400">
                        {subtitle}
                      </span>
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-10 inline-flex items-center gap-3 rounded-lg bg-[#eeb84e] px-7 py-4 font-extrabold text-[#071426] shadow-lg shadow-[#eeb84e]/10 transition duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Connect With Us
                <ArrowRight size={19} />
              </a>
            </motion.div>

            <motion.div
              {...fade}
              className="relative mx-auto w-full max-w-2xl"
            >
              <div className="absolute -inset-4 rounded-[2rem] border border-[#eeb84e]/20" />
              <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#eeb84e]/10 blur-3xl" />

              <div className="group relative overflow-hidden rounded-2xl border border-[#eeb84e]/30 bg-[#10243a] shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#10243a]">
                  {heroSlides.map((slide, index) => (
                    <img
                      key={slide.image}
                      src={slide.image}
                      alt={`${slide.title} - industrial machinery and equipment`}
                      loading="eager"
                      draggable="false"
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                        aboutSlide === index
                          ? 'scale-105 opacity-100'
                          : 'scale-100 opacity-0'
                      }`}
                    />
                  ))}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#04101f] via-[#071426]/10 to-transparent" />

                  <div className="absolute bottom-4 right-5 z-20 flex items-center gap-2">
                    {heroSlides.map((slide, index) => (
                      <span
                        key={slide.title}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          aboutSlide === index
                            ? 'w-8 bg-[#eeb84e]'
                            : 'w-2 bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#04101f] via-[#071426]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                  <div className="mb-4 h-1 w-14 rounded-full bg-[#eeb84e]" />
                  <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#eeb84e]">
                    SVL MACHINES
                  </p>
                  <h3 className="mt-3 max-w-md text-3xl font-black leading-tight text-white sm:text-4xl">
                    Connecting requirements with machinery solutions.
                  </h3>
                  <p className="mt-3 text-sm text-slate-300">
                    Sourcing. Procurement. Coordination.
                  </p>
                </div>
              </div>

              <div className="relative -mt-1 ml-auto mr-5 flex w-fit items-center gap-3 rounded-xl border border-[#eeb84e]/30 bg-[#10243a] px-5 py-4 shadow-xl sm:mr-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eeb84e]/15 text-[#eeb84e]">
                  <Globe2 size={22} />
                </span>
                <span>
                  <span className="block text-sm font-extrabold text-white">
                    Global Machinery Sourcing
                  </span>
                  <span className="mt-1 block text-xs text-slate-400">
                    Bengaluru, India
                  </span>
                </span>
              </div>
            </motion.div>

          </div>
        </section>


        {/* CINEMATIC GLOBAL MACHINERY SHOWCASE */}
        <section className="svl-cinematic relative isolate overflow-hidden bg-[#061326] text-white">
          <style>{`
            @keyframes svl-gold-beam {
              0% { transform: translateX(-130%) skewX(-20deg); opacity: 0; }
              20% { opacity: .8; }
              75% { opacity: .55; }
              100% { transform: translateX(230%) skewX(-20deg); opacity: 0; }
            }

            @keyframes svl-machine-float {
              0%, 100% { transform: perspective(1100px) rotateY(-7deg) translateY(0); }
              50% { transform: perspective(1100px) rotateY(-2deg) translateY(-14px); }
            }

            @keyframes svl-gold-pulse {
              0%, 100% { box-shadow: 0 0 15px rgba(238,184,78,.12); }
              50% { box-shadow: 0 0 38px rgba(238,184,78,.32); }
            }

            .svl-cinematic-beam {
              position: absolute;
              top: 0;
              left: 0;
              width: 35%;
              height: 2px;
              background: linear-gradient(90deg, transparent, #f6d58a, #eeb84e, transparent);
              animation: svl-gold-beam 7s ease-in-out infinite;
            }

            .svl-machine-visual {
              animation: svl-machine-float 7s ease-in-out infinite;
              transform-style: preserve-3d;
            }

            .svl-machine-frame {
              animation: svl-gold-pulse 5s ease-in-out infinite;
            }

            @media (prefers-reduced-motion: reduce) {
              .svl-cinematic-beam, .svl-machine-visual, .svl-machine-frame {
                animation: none !important;
              }
            }
          `}</style>

          <div className="absolute inset-0 -z-20 bg-[url('/images/industrial.jpg')] bg-cover bg-center" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#04101f]/[.98] via-[#07182c]/90 to-[#071426]/75" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#04101f]/90 via-transparent to-[#061326]/40" />

          <div className="svl-cinematic-beam" />
          <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#d6a843]/10 blur-[100px]" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[110px]" />

          <div className="section relative grid min-h-[650px] items-center gap-14 py-24 lg:min-h-[760px] lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-28">

            <motion.div
              initial={{ opacity: 0, x: -45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative z-10"
            >
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#eeb84e]/30 bg-white/[.06] px-5 py-3 shadow-lg backdrop-blur-xl">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#eeb84e]" />
                <span className="text-[10px] font-extrabold uppercase tracking-[.32em] text-[#f2c66c] sm:text-xs">
                  Beyond Boundaries ? SVL Machines
                </span>
              </div>

              <p className="mb-4 text-xs font-bold uppercase tracking-[.35em] text-slate-300">
                FROM REQUIREMENT TO REALITY
              </p>

              <h2 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.4rem]">
                ENGINEERING
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#f8dfaa] via-[#eeb84e] to-[#b77b25]">
                  POSSIBILITIES.
                </span>
                <span className="mt-2 block text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                  POWERING PROGRESS.
                </span>
              </h2>

              <div className="mt-8 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#f8dfaa] to-transparent" />

              <p className="mt-8 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
                The right machinery. The right connections. The right direction.
                We bring machinery sourcing, supplier coordination and
                procurement support together to help move your business forward.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#quote"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl border border-[#f5d38a]/70 bg-gradient-to-r from-[#f0c36a] to-[#bd842d] px-7 py-4 text-sm font-black uppercase tracking-wider text-[#071426] shadow-[0_10px_35px_rgba(214,168,67,.2)] transition duration-500 hover:-translate-y-1 hover:scale-[1.02] hover:from-white hover:to-white"
                >
                  Discuss Your Project
                  <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 bg-white/[.08] px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-[#eeb84e] hover:bg-[#eeb84e]/15 hover:text-[#f8d991]"
                >
                  Explore Our Services
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/15 pt-7">
                {['MACHINERY SOURCING', 'SUPPLIER CONNECTIONS', 'PROCUREMENT SUPPORT'].map((item, index) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#eeb84e]" />
                    <span className="text-[9px] font-bold tracking-[.17em] text-slate-300 sm:text-[10px]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 45, scale: .94 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1 }}
              className="relative mx-auto w-full max-w-2xl"
            >
              <div className="absolute -inset-8 rounded-full bg-[#d6a843]/10 blur-[75px]" />

              <div className="svl-machine-frame relative rounded-[2rem] border border-[#eeb84e]/40 bg-gradient-to-br from-white/15 via-white/[.04] to-transparent p-2 shadow-2xl backdrop-blur-sm sm:p-3">
                <div className="svl-machine-visual relative overflow-hidden rounded-[1.5rem]">
                  <img
                    src="/images/construction.jpg"
                    alt="Heavy machinery and industrial equipment"
                    loading="lazy"
                    draggable="false"
                    className="aspect-[5/4] w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#04101f]/95 via-[#071426]/5 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#eeb84e]/10 via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 rounded-lg border border-white/20 bg-[#071426]/55 px-4 py-2 backdrop-blur-xl sm:left-7 sm:top-7">
                    <p className="text-[9px] font-extrabold uppercase tracking-[.25em] text-[#f2c66c]">
                      SVL MACHINES
                    </p>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 sm:bottom-9 sm:left-9 sm:right-9">
                    <div className="mb-4 h-[3px] w-14 rounded-full bg-[#eeb84e]" />
                    <p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#f2c66c]">
                      MACHINERY SOLUTIONS
                    </p>
                    <h3 className="mt-2 text-2xl font-black leading-tight text-white sm:text-4xl">
                      Built Around Your Requirements.
                    </h3>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-7 -left-2 flex items-center gap-3 rounded-xl border border-[#eeb84e]/30 bg-[#0b1d32]/90 px-4 py-4 shadow-2xl backdrop-blur-xl sm:-left-7 sm:px-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#eeb84e]/15 text-[#eeb84e]">
                  <Globe2 size={24} />
                </span>
                <span>
                  <span className="block text-xs font-extrabold text-white sm:text-sm">
                    Connecting Businesses
                  </span>
                  <span className="mt-1 block text-[10px] text-slate-400">
                    Bengaluru ? India
                  </span>
                </span>
              </div>

              <div className="absolute -right-1 -top-7 hidden rounded-xl border border-white/15 bg-white/[.08] px-5 py-4 shadow-xl backdrop-blur-xl sm:block">
                <p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#eeb84e]">
                  YOUR NEXT PROJECT
                </p>
                <p className="mt-1 text-sm font-extrabold text-white">
                  Starts With The Right Machine.
                </p>
              </div>
            </motion.div>

          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="relative overflow-hidden bg-[#071629]">
          <div
            className="absolute inset-0 opacity-[0.25]"
            style={{
              backgroundImage: "url('/images/industrial.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#071629]/75 via-[#0b2038]/80 to-[#071629]/75" />

          <div className="section relative">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#d6a843]">
                  What We Do
                </p>
                <h2 className="max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                  Complete Machinery
                  <span className="block text-[#d6a843]">Sourcing Solutions.</span>
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                  From identifying the right equipment to coordinating suppliers
                  and delivery, we help simplify your machinery requirements.
                </p>
              </div>

              <a href="#quote" className="btn btn-gold inline-flex w-fit items-center gap-2">
                Discuss Your Requirement <ArrowRight size={18} />
              </a>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ t, d, i: Icon }, index) => (
                <motion.div
                  key={t}
                  {...fade}
                  whileHover={{ y: -8 }}
                  className="group relative min-h-[265px] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#142b45] to-[#0b1d32] p-7 transition-all duration-300 hover:border-[#d6a843]/70 hover:shadow-[0_18px_50px_rgba(0,0,0,0.3)] sm:p-8"
                >
                  <div className="absolute right-5 top-2 text-6xl font-black text-white/[0.045] transition-colors duration-300 group-hover:text-[#d6a843]/10">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#d6a843]/30 bg-[#d6a843]/10 transition-all duration-300 group-hover:border-[#d6a843] group-hover:bg-[#d6a843]">
                      <Icon className="h-8 w-8 text-[#e5b94f] transition-colors duration-300 group-hover:text-[#071629]" strokeWidth={1.6} />
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] text-slate-500">
                      SERVICE / {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <div className="mb-4 h-[2px] w-12 bg-[#d6a843] transition-all duration-300 group-hover:w-20" />
                    <h3 className="text-xl font-bold text-white transition-colors group-hover:text-[#e5b94f]">
                      {t}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {d}
                    </p>
                  </div>

                  <a
                    href="#quote"
                    className="relative mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d6a843] transition-all group-hover:gap-4"
                  >
                    Enquire Now <ArrowRight size={15} />
                  </a>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
              <p className="text-sm text-slate-400">
                Have a specific machinery requirement?
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#e5b94f]">
                Connect with SVL Machines <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>
        {/* PREMIUM LUXURY PROCESS TIMELINE */}
        <section id="process" className="relative isolate overflow-hidden bg-[#061426] py-24 sm:py-28">
          <div
            className="absolute inset-0 -z-20 opacity-30"
            style={{
              backgroundImage: "url('/images/construction.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#061426]/95 via-[#0a1e34]/90 to-[#061426]/95" />
          <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#d6a843]/[0.07] blur-[110px]" />
          <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-blue-500/[0.07] blur-[120px]" />

          <div className="section relative">
            <div className="mx-auto mb-20 max-w-3xl text-center">
              <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#d6a843]/30 bg-[#d6a843]/[0.07] px-5 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e5b94f] shadow-[0_0_12px_#d6a843]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#e5b94f]">
                  A Clear Process
                </span>
              </div>

              <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                How We <span className="text-[#d6a843]">Work.</span>
              </h2>

              <div className="mx-auto mt-6 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#d6a843] to-transparent" />

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                A straightforward journey from your machinery requirement
                to sourcing, quotation and delivery coordination.
              </p>
            </div>

            <div className="relative mx-auto max-w-7xl">
              {/* Desktop connecting line */}
              <div className="absolute left-[12.5%] right-[12.5%] top-[37px] hidden h-px bg-gradient-to-r from-transparent via-[#d6a843]/80 to-[#d6a843]/80 lg:block" />
              <div className="absolute left-[12.5%] right-[12.5%] top-[37px] hidden h-px bg-gradient-to-r from-transparent via-white/30 to-transparent lg:block" />

              {/* Mobile connecting line */}
              <div className="absolute bottom-16 left-[31px] top-10 w-px bg-gradient-to-b from-[#d6a843] via-[#d6a843]/50 to-transparent lg:hidden" />

              <div className="grid gap-9 lg:grid-cols-4 lg:gap-5">
                {steps.map(({ t, i: Icon }, index) => (
                  <motion.div
                    key={t}
                    {...fade}
                    whileHover={{ y: -8 }}
                    className="group relative"
                  >
                    <div className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:text-center">
                      {/* Numbered icon */}
                      <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#d6a843]/70 bg-[#0b2038] shadow-[0_0_0_7px_rgba(214,168,67,0.06),0_0_30px_rgba(214,168,67,0.12)] transition-all duration-500 group-hover:scale-110 group-hover:border-[#f2ce78] group-hover:bg-[#d6a843] group-hover:shadow-[0_0_35px_rgba(214,168,67,0.35)] lg:mx-auto">
                        <Icon className="h-7 w-7 text-[#e5b94f] transition-colors duration-300 group-hover:text-[#071629]" strokeWidth={1.6} />
                        <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#d6a843] bg-[#071629] text-[9px] font-black text-[#e5b94f]">
                          0{index + 1}
                        </span>
                      </div>

                      {/* Stage card */}
                      <div className="min-h-[265px] flex-1 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.025] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.16)] backdrop-blur-xl transition-all duration-500 group-hover:border-[#d6a843]/50 group-hover:bg-white/[0.09] group-hover:shadow-[0_20px_55px_rgba(0,0,0,0.3)] lg:mt-8 lg:w-full lg:flex-none">
                        <div className="flex items-center justify-between lg:justify-center">
                          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#d6a843]">
                            Stage 0{index + 1}
                          </span>
                          <span className="text-3xl font-black tracking-tight text-white/[0.12] lg:hidden">
                            0{index + 1}
                          </span>
                        </div>

                        <h3 className="mt-5 text-xl font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#e5b94f]">
                          {t}
                        </h3>

                        <div className="mt-5 h-px w-12 bg-gradient-to-r from-[#d6a843] to-transparent transition-all duration-500 group-hover:w-24 lg:mx-auto" />

                        <p className="mt-5 text-sm leading-7 text-slate-300">
                          {[
                            'Share your machinery specifications, requirements and project needs with our team.',
                            'We help identify suitable equipment and coordinate with relevant suppliers.',
                            'Receive pricing and relevant details to review your machinery options.',
                            'We coordinate shipping and delivery arrangements for your order.'
                          ][index]}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-16 text-center">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400">
                Your machinery journey starts here
              </p>
              <a
                href="#quote"
                className="group inline-flex items-center gap-3 rounded-md border border-[#e5b94f]/70 bg-gradient-to-r from-[#c99a35] to-[#edc76d] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#071629] shadow-[0_8px_30px_rgba(214,168,67,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_38px_rgba(214,168,67,0.35)]"
              >
                Start Your Requirement
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </section>
        {/* QUOTE */}
        <section id="quote" className="relative overflow-hidden bg-[#08182b]">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('/images/construction.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6">
            <div className="mb-10 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Let's Get Started</p>
              <h2 className="mt-3 text-3xl font-extrabold !text-white sm:text-5xl">Request a Machinery Quote</h2>
              <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
                Tell us about the equipment you are looking for. Our team can
                help coordinate the next steps.
              </p>
            </div>
            <QuoteForm />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-white">
          <div className="section">
            <Head k="Get In Touch" t="Let's Connect" />
            <div className="grid gap-6 md:grid-cols-3">
              {[
                [Phone, 'Call Us', CONTACT.phone, `tel:${CONTACT.phone.replace(/\s/g, '')}`],
                [Mail, 'Email Us', CONTACT.email, `mailto:${CONTACT.email}`],
                [MapPin, 'Our Location', CONTACT.place, null]
              ].map(([Icon, label, value, href]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-steel p-8 text-center transition hover:-translate-y-1 hover:shadow-lg">
                  <Icon className="mx-auto h-9 w-9 text-[#bd892e]" />
                  <h3 className="mt-4 text-lg font-bold text-navy">{label}</h3>
                  {href
                    ? <a href={href} className="mt-2 block break-all text-sm text-slate-600 hover:text-[#bd892e]">{value}</a>
                    : <p className="mt-2 text-sm text-slate-600">{value}</p>}
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#bd892e]">
                Connect With SVL Machines
              </p>
              <div className="flex flex-wrap items-center justify-center gap-5">
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
                  aria-label="Instagram"
                  className="group flex h-14 w-14 items-center justify-center rounded-full border border-[#bd892e]/40 bg-[#071629] text-[#e5b94f] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#e5b94f] hover:bg-[#bd892e] hover:text-white hover:shadow-[0_10px_30px_rgba(189,137,46,0.3)]">
                  <Instagram size={23} />
                </a>
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"
                  aria-label="Facebook"
                  className="group flex h-14 w-14 items-center justify-center rounded-full border border-[#bd892e]/40 bg-[#071629] text-[#e5b94f] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#e5b94f] hover:bg-[#bd892e] hover:text-white hover:shadow-[0_10px_30px_rgba(189,137,46,0.3)]">
                  <Facebook size={23} />
                </a>
                <a href="https://wa.me/918618548652?text=Hello%20SVL%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20machinery."
                  target="_blank" rel="noreferrer" aria-label="WhatsApp SVL Machines"
                  className="group flex h-14 w-14 items-center justify-center rounded-full border border-[#bd892e]/40 bg-[#071629] text-[#e5b94f] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#e5b94f] hover:bg-[#bd892e] hover:text-white hover:shadow-[0_10px_30px_rgba(189,137,46,0.3)]">
                  <MessageCircle size={23} />
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Follow us and connect with our team.
              </p>
            </div>
            <LocationMap />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#061326] py-10 text-center text-sm text-slate-400">
        <p className="font-display text-xl font-extrabold !text-white">
          SVL <span className="text-gold">MACHINES</span>
        </p>
        <p className="mt-3">{CONTACT.phone} · {CONTACT.email} · {CONTACT.place}</p>
        <div className="mx-auto my-6 h-px max-w-5xl bg-white/10" />
        <p>© {new Date().getFullYear()} SVL Machines. All rights reserved.</p>
        <p className="mt-2 text-xs">Machinery sourcing · Import · Export</p>
      </footer>
    </>
  );
}







