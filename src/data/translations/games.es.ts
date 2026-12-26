export interface GameTranslation {
  nombre: string;
  descripcion: string;
  slogan_desc: string;
  patch_notes_description: string;
}

export const gamesTranslations: Record<string, GameTranslation> = {
  "genshin-impact": {
    nombre:
      "Cuenta Regresiva Genshin Impact - Próxima Versión, Banners y Parche",
    descripcion:
      "Cuenta regresiva para el lanzamiento de Genshin Impact 7.4 en todas las regiones como América, Europa, Asia. Sigue la hora de la próxima actualización de Genshin Impact, los banners de personajes, el mantenimiento y las notas del parche oficiales.",
    slogan_desc: "La batalla final contra el Orden Celestial",
    patch_notes_description:
      "Últimas notas del parche oficiales de Genshin Impact 7.3 en Hoyolab",
  },
  "wuthering-waves": {
    nombre: "Cuenta Regresiva Nueva Versión Wuthering Waves",
    descripcion:
      "Cuenta regresiva Wuthering Waves 4.1 para todas las regiones como América, Europa, Asia. Cuenta regresiva de banners, notas del parche y más.",
    slogan_desc:
      "La Nueva Federacion esta disponible, nuevos personajes y más.",
    patch_notes_description:
      "Últimas notas del parche para Wuthering Waves 4.0",
  },
  "honkai-star-rail": {
    nombre: "Cuenta Regresiva Nueva Versión Honkai Star Rail",
    descripcion:
      "Cuenta regresiva Honkai Star Rail 5.0 para todas las regiones como América, Europa, Asia. Cuenta regresiva de banners, notas del parche y más.",
    slogan_desc:
      "HSR x ZZZ Collab está ahora disponible, nuevos personajes y más.",
    patch_notes_description:
      "Últimas notas del parche para Honkai Star Rail 4.8",
  },
  "zenless-zone-zero": {
    nombre: "Cuenta Regresiva Nueva Versión Zenless Zone Zero",
    descripcion:
      "Cuenta regresiva Zenless Zone Zero 3.5 para todas las regiones como América, Europa, Asia. Cuenta regresiva de banners, notas del parche y más.",
    slogan_desc: "Agonista de la Vacuidad Sunbringer llega a ZZZ",
    patch_notes_description:
      "Últimas notas del parche para Zenless Zone Zero 3.4",
  },
  "arknights-endfield": {
    nombre: "Cuenta Regresiva Nueva Versión Arknights Endfield",
    descripcion:
      "Cuenta regresiva Arknights Endfield 2.0 para todas las regiones como América, Europa, Asia. Cuenta regresiva de banners, notas del parche y más.",
    slogan_desc: "La versión 1.7 ya está disponible, nuevos personajes y más.",
    patch_notes_description:
      "Últimas notas del parche para Arknights Endfield 1.7",
  },
  "neverness-to-everness": {
    nombre: "Cuenta Regresiva Nueva Versión Neverness to Everness",
    descripcion:
      "Cuenta regresiva Neverness to Everness 2.0 para todas las regiones como América, Europa, Asia. Cuenta regresiva de banners, notas del parche y más.",
    slogan_desc:
      "La versión 1.6 de Neverness to Everness ya está disponible, nuevos personajes y más.",
    patch_notes_description:
      "Últimas notas del parche para Neverness to Everness 1.6",
  },
};
