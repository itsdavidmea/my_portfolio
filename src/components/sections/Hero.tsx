import { sections } from "@/data/sections";
import { profile } from "@/data/profile";
import { IconMail } from "@/components/ui/icons";
import SocialButtons from "@/components/ui/SocialButtons";
import ResumeButton from "@/components/ui/ResumeButton";

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-name">
      <h1 id="hero-name" className="hero-name">
        <span className="sr-only">{profile.name}, {profile.role}</span>
        <span aria-hidden="true">
          <span className="ln n1">David</span>
          <span className="ln n2">Méa Andjou</span>
        </span>
      </h1>

      <span className="hero-tag l" aria-hidden="true">
        [ SWE <span className="sep">@</span> Carleton ]
      </span>
      <span className="hero-tag r" aria-hidden="true">
        [ Co-op <span className="sep">@</span> 8x8 ]
      </span>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="hero-photo"
        src={profile.hero.large.src}
        srcSet={`${profile.hero.small.src} 720w, ${profile.hero.large.src} 1100w`}
        sizes="(max-width: 767px) 100vw, 640px"
        width={profile.hero.width}
        height={profile.hero.height}
        alt="David Méa Andjou smiling with arms crossed, in a light zip-up jacket, black and white portrait"
        fetchPriority="high"
        decoding="async"
      />

      <div className="hero-top">
        <p className="role">
          <i aria-hidden="true" />
          <b>{profile.role}</b>
        </p>
        <p className="quote">{profile.quote}</p>
      </div>

      <div className="hero-meta">
        <div className="cta-row">
          <ResumeButton />
          <a className="btn" href={`mailto:${profile.email}`}>
            <IconMail /> Email
          </a>
        </div>
        <div className="cta-row">
          <SocialButtons size="sm" />
          <a className="scroll-cue" href={`#${sections[0].id}`}>
            <i aria-hidden="true" />
            Scroll
          </a>
        </div>
      </div>
      <a className="scroll-cue desk" href={`#${sections[0].id}`} aria-label={`Scroll to ${sections[0].label}`}>
        <i aria-hidden="true" />
        Scroll
      </a>
    </section>
  );
}
