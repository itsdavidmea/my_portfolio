import { profile } from "@/data/profile";
import { IconInstagram } from "@/components/ui/icons";
import Kick from "@/components/ui/Kick";
import Disp from "@/components/ui/Disp";
import SocialButtons from "@/components/ui/SocialButtons";
import ResumeButton from "@/components/ui/ResumeButton";
import { ext } from "@/lib";

export default function Contact() {
  return (
    <section id="contact" className="section pad contact" aria-labelledby="contact-h">
      <Kick n="06">Contact</Kick>
      <Disp id="contact-h" lines={[<>Let&apos;s</>, <><em>talk.</em></>]} />
      <div className="contact-row">
        <div>
          <p className="lede rv">
            Open to internships and co-ops in software and AI engineering.
          </p>
          <a className="mail rv" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div className="cta-row rv">
          <ResumeButton />
          <SocialButtons />
          <a className="btn" href={profile.social.instagram} {...ext}>
            <IconInstagram /> Instagram <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
      <footer className="foot">
        <span>© 2026 {profile.name} :: Built with Next.js</span>
        <span>Press ⌘K or / for the command menu</span>
        <a href="#top">
          <span className="roll" data-t="Back to top ↑">
            <span>Back to top ↑</span>
          </span>
        </a>
      </footer>
    </section>
  );
}
