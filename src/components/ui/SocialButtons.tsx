import { profile } from "@/data/profile";
import { IconGitHub, IconLinkedIn } from "@/components/ui/icons";
import { ext } from "@/lib";

export default function SocialButtons({ size = "" }: { size?: string }) {
  return (
    <>
      <a className={`btn ${size}`} href={profile.social.github} {...ext}>
        <IconGitHub /> GitHub <span className="sr-only">(opens in a new tab)</span>
      </a>
      <a className={`btn ${size}`} href={profile.social.linkedin} {...ext}>
        <IconLinkedIn /> LinkedIn <span className="sr-only">(opens in a new tab)</span>
      </a>
    </>
  );
}
