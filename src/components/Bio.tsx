import asciiArt from "../assets/ascii_art.jpg";
import profilePicture from "../assets/profile_picture.jpg";

export default function Bio() {
  return (
    <div className="grid grid-cols-4 gap-5">
      <div className="col-span-3 space-y-8">
        <p className="text-2xl">
          I’m a web developer based in Besançon, France. <br />
          I make full-stack apps that look beautiful and function well. <br />
          As a passionate coder, quality results is my priority.
        </p>
        <img
          src={asciiArt}
          alt="Ascii art"
          className="max-h-[220px] rounded-2xl w-full object-cover"
        />
      </div>
      <div className="h-full ">
        <img
          src={profilePicture}
          alt="Profile Picture"
          className="rounded-2xl w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
