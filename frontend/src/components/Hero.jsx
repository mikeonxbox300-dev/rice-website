import Marquee from "react-fast-marquee";
import { FaDiscord, FaBolt, FaShieldAlt } from "react-icons/fa";
import { SiCashapp } from "react-icons/si";

export default function Hero({ discordUrl }) {
  return (
    <section className="relative overflow-hidden">
      {/* Huge background watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 left-0 right-0 text-center select-none"
      >
        <span
          className="font-mono font-extrabold uppercase tracking-tighter"
          style={{
            fontSize: "22vw",
            lineHeight: 1,
            color: "transparent",
            WebkitTextStroke: "1px rgba(176,38,255,0.10)",
          }}
        >
          RICE
        </span>
      </div>

      {/* Purple radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(176,38,255,0.22) 0%, transparent 60%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -right-40 w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(176,38,255,0.18) 0%, transparent 60%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 fade-up">
            <div className="flex items-center gap-3 mb-7">
              <span className="status-dot" />
              <span className="label">system online · accepting orders</span>
            </div>

            <div className="label mb-3 fade-up delay-1">$ ./welcome --user=guest<span className="caret h-3"></span></div>

            <h1 className="font-mono font-extrabold leading-[0.92] tracking-tighter uppercase text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] fade-up delay-1">
              rice
              <br />
              <span className="text-neutral-600">services</span>
              <span className="text-[#b026ff] glow-green">.</span>
            </h1>

            <p className="mt-7 max-w-xl text-neutral-300 text-base md:text-lg leading-relaxed fade-up delay-2">
              The Discord arsenal. <span className="text-white font-bold">Nuke bots, Nitro tools, raid kits</span> and more — shipped from a terminal,
              paid through Cashapp, delivered through Discord. Built for operators, by operators.
            </p>

            <div className="mt-9 flex flex-wrap gap-3 fade-up delay-3" data-testid="hero-ctas">
              <a href="#products" className="btn-mono" data-testid="hero-shop-btn">
                <span>{">"} browse arsenal</span>
              </a>
              <a
                href={discordUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-discord"
                data-testid="hero-discord-btn"
              >
                <FaDiscord size={18} /> Join Discord
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-2 fade-up delay-4">
              <span className="chip chip-green"><SiCashapp /> cashapp ready</span>
              <span className="chip"><FaDiscord /> discord native</span>
              <span className="chip"><FaBolt /> instant delivery</span>
              <span className="chip"><FaShieldAlt /> tested daily</span>
            </div>
          </div>

          <div className="lg:col-span-5 fade-up delay-2">
            <div className="card-static relative overflow-hidden">
              <div className="absolute inset-0 grid-overlay opacity-50 pointer-events-none" />
              <div className="relative p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  <span className="ml-auto label">rice@services ~ %</span>
                </div>
                <pre className="text-xs sm:text-sm leading-6 text-neutral-300 whitespace-pre-wrap font-mono">
{`> connect rice.services
[ok] handshake complete
[ok] vault unlocked

> list arsenal
  nuke_bot_premium...`}<span className="text-[#b026ff]">$4.99</span>{`
  nitro_generator....`}<span className="text-[#b026ff]">$?.??</span>{`
  raid_kit_v2.......`}<span className="text-[#b026ff]">$?.??</span>{`
  token_grabber.....`}<span className="text-[#b026ff]">$?.??</span>{`

> checkout --method cashapp
[->] send to `}<span className="text-[#b026ff]">$mike2shifty2</span>{`
[->] screenshot receipt
[->] open ticket in discord

> warranty
educational use only`}<span className="caret h-3 align-middle"></span>
                </pre>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
              <Stat k="vendor" v="trusted" />
              <Stat k="avg ship" v="<5m" />
              <Stat k="uptime" v="99.9%" />
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="relative border-y border-[#1a1a1a] bg-[#0a0a0a]/60 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <Feature label="discord-native" sub="tickets, not stripe" icon={<FaDiscord />} />
          <Feature label="instant delivery" sub="under 5 minutes" icon={<FaBolt />} />
          <Feature label="cashapp checkout" sub="$mike2shifty2" icon={<SiCashapp />} />
          <Feature label="vetted tools" sub="tested in-house" icon={<FaShieldAlt />} />
        </div>
      </div>

      <div className="tape py-3 overflow-hidden border-y border-black">
        <Marquee gradient={false} speed={50}>
          <span className="font-mono font-extrabold uppercase tracking-[0.22em] text-sm px-8">
            rice.services • nuke bots • nitro tools • raid kits • token services • discord arsenal • instant delivery • cashapp ready •
          </span>
        </Marquee>
      </div>
    </section>
  );
}

function Stat({ k, v }) {
  return (
    <div className="card-static p-3">
      <div className="label">{k}</div>
      <div className="font-mono font-extrabold text-white text-base mt-1 uppercase">{v}</div>
    </div>
  );
}

function Feature({ label, sub, icon }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="w-10 h-10 flex items-center justify-center border border-[#3a1a4f] text-[#b026ff] text-lg shrink-0"
        style={{ boxShadow: "0 0 18px rgba(176,38,255,0.18) inset" }}
      >
        {icon}
      </div>
      <div>
        <div className="font-mono uppercase text-white text-sm font-bold tracking-tight">{label}</div>
        <div className="label mt-1">{sub}</div>
      </div>
    </div>
  );
}
