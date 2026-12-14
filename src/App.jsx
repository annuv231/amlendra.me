import { EnvelopeSimple, GithubLogo, LinkedinLogo, XLogo } from "@phosphor-icons/react";

const PROJECTS = [
  {
    name: "ChessPolgar",
    href: "https://chesspolgar.pages.dev/",
    description: "Practice chess opening lines and puzzles for free",
  },
  {
    name: "AstroArts",
    href: "https://astrofarts.in/",
    description: "Online collaborative drawing games for friends",
  },
];

const SOCIALS = [
  { name: "X", href: "https://x.com/amlendraJS", Icon: XLogo },
  { name: "GitHub", href: "https://github.com/annuv231", Icon: GithubLogo },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/amlendra/", Icon: LinkedinLogo },
  { name: "hi@amlendra.me", href: "mailto:hi@amlendra.me", Icon: EnvelopeSimple, external: false },
];

function VineTrail() {
  return (
    <div className="vine-trail" aria-hidden="true">
      <img src="/vine.webp" alt="" className="vine vine-a" decoding="async" />
      <div className="vine vine-b">
        <img src="/vine.webp" alt="" className="vine-b-leaf" decoding="async" />
      </div>
      <div className="vine-c-wrap">
        <img src="/vine.webp" alt="" className="vine vine-c" decoding="async" />
      </div>
    </div>
  );
}

function Logo({ src }) {
  return (
    <span className="relative size-[41px] shrink-0 overflow-hidden rounded-full bg-white">
      <img src={src} alt="" className="absolute inset-[7px] size-[27px] object-contain" />
    </span>
  );
}

export default function App() {
  return (
    <div className="bg-paper text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <div className="relative w-full overflow-hidden">
        <div className="vine-layer">
          <div className="vine-artboard">
            <VineTrail />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[428px] [container-type:inline-size] md:max-w-[520px] lg:max-w-[580px]">
          <img
            src="/portrait.png"
            alt="Amlendra at a laptop with a cat beside him"
            className="portrait-img"
            decoding="async"
          />

          <main id="content" className="relative z-[15] px-[4.9%] pt-[32%] pb-3">
            <header className="max-w-[70%]">
              <h1 className="font-display text-[clamp(2.55rem,11.2cqi,3rem)] leading-none font-semibold">
                Amlendra
              </h1>
              <p className="mt-1 font-pronounce text-[14px] font-light italic">noun</p>
              <p className="font-pronounce text-[14px]">[Umm-Len-druh]</p>
              <p className="mt-2 max-w-[18.2rem] text-[12px] leading-[1.45] text-muted">
                Someone who believes there is always more to see, more to understand, and more to wonder about.
              </p>
            </header>

            <section className="mt-[4.6rem]" aria-labelledby="work-heading">
              <h2 id="work-heading" className="text-[20px] font-normal">
                Work
              </h2>
              <ul className="mt-5 space-y-[19px]">
                <li className="flex items-center gap-3">
                  <Logo src="/fcm.svg" />
                  <div className="min-w-0 flex-1">
                    <p className="font-company text-[14px]">FCM Travel</p>
                    <p className="text-[12px] text-muted">Sr. Automation Engineer</p>
                  </div>
                  <p className="shrink-0 text-[14px] text-muted">2025- present</p>
                </li>
                <li className="flex items-center gap-3">
                  <Logo src="/tcs.png" />
                  <div className="min-w-0 flex-1">
                    <p className="font-company text-[14px]">tata consultancy services</p>
                    <p className="text-[12px] text-muted">System Engineer</p>
                  </div>
                  <p className="shrink-0 text-[14px] text-muted">2021- 2025</p>
                </li>
              </ul>
            </section>

            <section className="mt-10" aria-labelledby="made-heading">
              <p id="made-heading" className="text-[13px] text-muted">
                Things I made when I was bit bored
              </p>
              <ul className="mt-1.5 space-y-4">
                {PROJECTS.map(({ name, href, description }) => (
                  <li key={name}>
                    <h2>
                      <a
                        href={href}
                        className="cursor-pointer text-[16px] font-medium transition-opacity duration-200 hover:opacity-70"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {name}
                      </a>
                    </h2>
                    <p className="mt-1 max-w-[18.4rem] text-[12px] text-muted">
                      {description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8" aria-labelledby="socials-heading">
              <h2 id="socials-heading" className="text-[20px] font-normal">
                socials
              </h2>
              <ul className="mt-4 space-y-3">
                {SOCIALS.map(({ name, href, Icon, external = true }) => (
                  <li key={name}>
                    <a
                      href={href}
                      className="flex cursor-pointer items-center gap-3.5 transition-opacity duration-200 hover:opacity-70"
                      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                      <span className="flex size-[41px] shrink-0 items-center justify-center">
                        <Icon size={28} weight="regular" className="text-social" aria-hidden="true" />
                      </span>
                      <span className="text-[14px] font-medium">{name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
