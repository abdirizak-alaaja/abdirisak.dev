import { Project } from "../types/projects";

const icon = (file: string) => `/images/skills/${file}.svg`;

export const projects: Project[] = [
  {
    title: "AniShelf",
    description:
      "An anime discovery app and personal anime list built with Flutter, powered by the Jikan API (an unofficial MyAnimeList API). It uses MyAnimeList's light and dark color schemes, with dark mode as the default.",
    category: "App development",
    tag: [
      { name: "Flutter", icon: icon("flutter") },
      { name: "Dart", icon: icon("dart") },
      { name: "Jikan API" },
    ],
    url: "https://anishelf.abdirisak.dev",
    sourceUrl: "https://github.com/abdirizak-alaaja/anime_list",
  },
  {
    title: "Echopal",
    description:
      "An open-source live audio streaming web app where people create and join rooms to talk with friends or meet new people. It gives communities a place to discuss what they care about, whether that's anime, software development, family and friends, or class.",
    category: "Web development",
    tag: [
      { name: "React", icon: icon("react") },
      { name: "Firebase", icon: icon("firebase") },
      { name: "Agora SDK" },
    ],
    url: "https://echopal.abdirisak.dev",
    sourceUrl: "https://github.com/abdirizak-alaaja/Echopal",
  },
  {
    title: "WaafiPay SDK",
    description:
      "A Go SDK for the WaafiPay payment APIs, covering the full range of payment flows: preauthorize, commit, cancel, hosted payment page (HPP) and more.",
    category: "Backend & tools",
    tag: [
      { name: "Go", icon: icon("go") },
      { name: "Gin" },
      { name: "WaafiPay" },
    ],
    sourceUrl: "https://github.com/abdirizak-alaaja/waafipay-sdk",
  },
  {
    title: "Syncthing",
    description:
      "A simple and secure file synchronization tool that lets you host and sync files using Cloudflare R2 storage.",
    category: "Backend & tools",
    tag: [
      { name: "Go", icon: icon("go") },
      { name: "Cloudflare R2", icon: icon("cloudflare") },
    ],
    sourceUrl: "https://github.com/abdirizak-alaaja/syncthing",
  },
  {
    title: "Jikan Gin API",
    description: "A Go wrapper for the Jikan v4 API.",
    category: "Backend & tools",
    tag: [
      { name: "Go", icon: icon("go") },
      { name: "Gin" },
      { name: "Jikan API" },
    ],
    sourceUrl: "https://github.com/abdirizak-alaaja/jikan-gin-api",
  },
  {
    title: "Tank on Fire",
    description:
      "An explosive, top-down 2D arcade shooter built entirely in Python with the Pygame library. Jump into intense arena combat, navigate destructible environments, and outmaneuver enemy tanks to survive.",
    category: "Games",
    tag: [{ name: "Python", icon: icon("python") }, { name: "Pygame" }],
    sourceUrl: "https://github.com/abdirizak-alaaja/Tank-on-Fire",
  },
  {
    title: "Space Invaders",
    description:
      "A simple implementation of the Space Invaders arcade game using Python and Pygame.",
    category: "Games",
    tag: [{ name: "Python", icon: icon("python") }, { name: "Pygame" }],
    sourceUrl: "https://github.com/abdirizak-alaaja/space-invaders",
  },
];
