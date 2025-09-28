import asciiArt from "../assets/ascii_art.jpg";
import profilePicture from "../assets/profile_picture.jpg";

export default function Bio() {
  return (
    <div className="grid grid-cols-4 md:gap-5 w-full mt-8 md:mt-0">
      <div className="col-span-4 md:col-span-3 space-y-8">
        <p className="md:text-2xl text-xl relative z-20">
          I’m a web developer based in Besançon, France. I make full-stack apps that look beautiful
          and function well. As a passionate coder, quality results is my priority.
        </p>
        <img
          src={asciiArt}
          alt="Ascii art"
          className="max-h-[220px] rounded-2xl w-full object-cover hidden md:block"
        />
      </div>
      <div className="h-full col-span-4 md:col-span-1">
        <img
          src={profilePicture}
          alt="Profile Picture"
          className="rounded-2xl w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
