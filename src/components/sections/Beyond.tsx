import { profile } from "@/data/profile";
import { IconInstagram } from "@/components/ui/icons";
import Kick from "@/components/ui/Kick";
import Disp from "@/components/ui/Disp";
import { ext } from "@/lib";

export default function Beyond() {
  return (
    <section id="beyond" className="section pad" aria-labelledby="beyond-h">
      <Kick n="05">Beyond code</Kick>
      <Disp id="beyond-h" lines={[<>Beyond</>, <><em>code</em></>]} />
      <div className="beyond">
        <div>
          <p className="big rv">
            As a kid I lacked confidence. Now I share my journey on Instagram to show that <em>anyone</em> can get
            here.
          </p>
          <p className="rv" style={{ marginTop: 24 }}>
            I make short videos about engineering and business. If one post helps someone believe they can do it
            too, it&apos;s worth it.
          </p>
          <p className="rv">I also organized Campus of Builders, a community of 30+ engineering students.</p>
        </div>
        <div className="ig rv">
          <span className="h">Instagram :: @itsdavidmea</span>
          <span className="n">
            ~300K
            <small>total views so far</small>
          </span>
          <a className="btn" href={profile.social.instagram} {...ext}>
            <IconInstagram /> Follow @itsdavidmea <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
      <p className="pull rv">
        Making the world a better place, <span>inspiring the new generation.</span>
      </p>
    </section>
  );
}
