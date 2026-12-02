import { profile } from "@/data/profile";
import { asset } from "@/lib";
import { IconDown } from "@/components/ui/icons";

const ResumeButton = ({ className = "btn primary" }: { className?: string }) => (
  <a className={className} href={asset(profile.resume)} download="David_Mea_Andjou_Resume.pdf">
    <IconDown /> Download résumé
  </a>
);

export default ResumeButton;
