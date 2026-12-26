export interface GameTranslation {
  nombre: string;
  descripcion: string;
  slogan_desc: string;
  patch_notes_description: string;
}

export const gamesTranslations: Record<string, GameTranslation> = {
  "genshin-impact": {
    nombre:
      "Genshin Impact Release Countdown - Next Version, Banners & Patch Notes",
    descripcion:
      "Genshin Impact 7.4 release countdown for all regions like America, Europe, Asia. Track the next Genshin Impact update time, character banner schedule, maintenance, and official patch notes.",
    slogan_desc: "The final battle against the Celestial Order",
    patch_notes_description:
      "Latest official patch notes for Genshin Impact 7.3 on Hoyolab",
  },
  "wuthering-waves": {
    nombre: "Wuthering Waves New Version Countdown",
    descripcion:
      "Wuthering Waves 4.1 Countdown for all region like America, Europe, Asia. Wuthering Banner Countdown, Patch Notes, and more.",
    slogan_desc: "New Federation is now available, new characters, and more.",
    patch_notes_description: "Latest patch notes for Wuthering Waves 4.0",
  },
  "honkai-star-rail": {
    nombre: "Honkai Star Rail New Version Countdown",
    descripcion:
      "Honkai Star Rail 5.0 Countdown for all region like America, Europe, Asia. Honkai Banner Countdown, Patch Notes, and more.",
    slogan_desc: "HSR x ZZZ Collab is now available, new characters, and more.",
    patch_notes_description: "Latest patch notes for Honkai Star Rail 4.8",
  },
  "zenless-zone-zero": {
    nombre: "Zenless Zone Zero New Version Countdown",
    descripcion:
      "Zenless Zone Zero 3.5 Countdown for all region like America, Europe, Asia. Zenless Banner Countdown, Patch Notes, and more.",
    slogan_desc: "Sunbringer is now available, new characters, and more.",
    patch_notes_description: "Latest patch notes for Zenless Zone Zero 3.4",
  },
  "arknights-endfield": {
    nombre: "Arknights Endfield New Version Countdown",
    descripcion:
      "Arknights Endfield 2.0 Countdown for all region like America, Europe, Asia. Arknights Banner Countdown, Patch Notes, and more.",
    slogan_desc: "Version 1.7 is now available, new characters, and more.",
    patch_notes_description: "Latest patch notes for Arknights Endfield 1.7",
  },
  "neverness-to-everness": {
    nombre: "Neverness to Everness New Version Countdown",
    descripcion:
      "Neverness to Everness 2.0 Countdown for all region like America, Europe, Asia. Neverness Banner Countdown, Patch Notes, and more.",
    slogan_desc:
      "Neverness to Everness 1.6 is now available, new characters, and more.",
    patch_notes_description: "Latest patch notes for Neverness to Everness 1.6",
  },
};
