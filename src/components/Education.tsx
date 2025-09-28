import { type Ref } from "react";
import uniLogo from "../assets/Logo_de_l'Université_Marie-et-Louis-Pasteur.png";
import ufrPic from "../assets/metrologie-2-apres.jpg";

interface Props {
  ref: Ref<HTMLDivElement>;
}
export default function Education({ ref }: Props) {
  return (
    <div className="mt-10 space-y-5" ref={ref}>
      <h2 className="font-medium md:text-4xl text-3xl">Education</h2>

      <div className="flex flex-col md:flex-row gap-5 relative">
        <img src={uniLogo} alt="University logo" className="w-44" />
        <div>
          <h3 className="font-medium text-2xl">Marie and Louis Pasteur University</h3>
          <p className="text-xl">Bachelor of Computer Science</p>
        </div>
      </div>
      <img
        src={ufrPic}
        alt="Faculty of science"
        className="max-h-[330px] w-full object-cover rounded-2xl"
      />
    </div>
  );
}
