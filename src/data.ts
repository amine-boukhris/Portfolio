import taskLockProject from "./assets/taskLockProject.png";
import caseCobraProject from "./assets/caseCobraProject.png";
import ecoWiseProject from "./assets/ecoWiseProject.png";
import downNotesProject from "./assets/downNotesProject.png";
import nikeStoreProject from "./assets/nikeStoreProject.png";
import techBlogProject from "./assets/techBlogProject.png";

import typescriptLogo from "./assets/ts-logo-256.png";
import tailwindcssLogo from "./assets/tailwindcss.png";
import nextjsLogo from "./assets/nextjs-icon-dark-background.png";
import expressLogo from "./assets/Expressjs.png";
import postgresqlLogo from "./assets/Postgresql_elephant.png";
import reactLogo from "./assets/react.png";

import iconX from "./assets/Platform=X (Twitter), Color=Original.png";
import iconInstagram from "./assets/Platform=Instagram, Color=Original.png";
import iconGithub from "./assets/Platform=Github, Color=Original.png";
import iconDribbble from "./assets/Platform=Dribbble, Color=Original.png";

import iconXNegative from "./assets/Platform=X (Twitter), Color=Negative.png";
import iconInstagramNegative from "./assets/Platform=Instagram, Color=Negative.png";
import iconGithubNegative from "./assets/Platform=Github, Color=Negative.png";
import iconDribbbleNegative from "./assets/Platform=Dribbble, Color=Negative.png";

export const icons = [
  {
    name: "X",
    icon: {
      light: iconX,
      dark: iconXNegative,
    },
    link: "https://x.com/AminBoukhris1",
  },
  {
    name: "Instagram",
    icon: {
      light: iconInstagram,
      dark: iconInstagramNegative,
    },
    link: "https://www.instagram.com/boukhris_amine_/",
  },
  {
    name: "Github",
    icon: {
      light: iconGithub,
      dark: iconGithubNegative,
    },
    link: "https://github.com/amine-boukhris",
  },
  {
    name: "Dribbble",
    icon: {
      light: iconDribbble,
      dark: iconDribbbleNegative,
    },
    link: "https://dribbble.com/amine_boukhris",
  },
];

export const skills = ["React", "Typescript", "Tailwindcss", "Next.JS", "Express.JS", "PostgreSQL"];
export const skillsImages = [
  reactLogo,
  typescriptLogo,
  tailwindcssLogo,
  nextjsLogo,
  expressLogo,
  postgresqlLogo,
];

export type Project = {
  img: string;
  title: string;
  description: string;
};

export const projects: Project[] = [
  {
    img: ecoWiseProject,
    title: "EcoWise",
    description:
      "A smart home solution that uses electronic sensors to monitor household electricity and water consumption. It generates clear reports, sends timely warnings, and offers personalized tips to help reduce waste and save on utilities.",
  },
  {
    img: caseCobraProject,
    title: "CaseCobra",
    description:
      "An e-commerce shop for custom phone cases. Users can upload their own photo, choose a case model, select options, and order a personalized case with ease.",
  },
  {
    img: taskLockProject,
    title: "TaskLock",
    description:
      "A Pomodoro-style focus timer combined with a to-do list. It lets you assign tasks with estimated time, work in focused intervals, and view reports of your daily productivity.",
  },
  {
    img: downNotesProject,
    title: "DownNote",
    description:
      "A Markdown-to-HTML editor with live preview, notes history, and a built-in text editor for fast, distraction-free writing.",
  },
  {
    img: nikeStoreProject,
    title: "Online Store",
    description:
      "A modern storefront showcasing Nike shoes, designed to demonstrate clean e-commerce layouts and shopping flow.",
  },
  {
    img: techBlogProject,
    title: "Tech Blog",
    description:
      "A sleek blog platform with a modern, tech-inspired design and color scheme for publishing and exploring technology articles.",
  },
];
