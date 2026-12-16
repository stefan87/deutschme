const icons: Record<string, string> = {
  "drill-0-listen": "listen-abeceda-izgovor.webp",
  "drill-1-listen": "listen-pozdravi-predstavljanje.webp",
  "drill-2-listen": "listen-brojevi.webp",
  "drill-3-listen": "listen-drzave-nacionalnosti.webp",
  "drill-4-listen": "listen-licni-podaci.webp",
  "drill-5-listen": "listen-porodica.webp",
  "drill-6-listen": "listen-osnovni-glagoli.webp",
  "drill-7-listen": "listen-dani-meseci.webp",
  "drill-8-listen": "listen-hrana-pice.webp",
  "drill-9-listen": "listen-osnovno-formiranje-recenica.webp",
  s0: "dm-germany-s0-auslaenderbehoerde.webp",
  s1: "dm-germany-s1-lekar.webp",
  s2: "dm-germany-s2-poslodavac.webp",
  s3: "dm-germany-s3-kolege.webp",
  s4: "dm-germany-s4-supermarket.webp",
  s5: "dm-germany-s5-stan.webp",
  s6: "dm-germany-s6-skola.webp",
  s7: "dm-germany-s7-institucija.webp",
  s8: "dm-germany-s8-telefon.webp",
  s9: "dm-germany-s9-banka.webp",
  s10: "dm-speaking-predstavljanje.webp",
  s11: "dm-speaking-u-kaficu.webp",
  s12: "dm-speaking-snalazenje.webp",
  s13: "dm-germany-s13-prevoz.webp",
  s14: "dm-icon-travel.webp",
  s15: "dm-icon-house.webp",
  s16: "dm-icon-work.webp",
  s17: "dm-icon-money.webp",
  s18: "dm-icon-school.webp",
  s19: "dm-icon-nature.webp",
};

export function practiceIcon(sessionId: string): string {
  const sceneId = sessionId.startsWith("listening-") ? sessionId.slice("listening-".length) : sessionId;
  return `${import.meta.env.BASE_URL}icons/${icons[sceneId] ?? "dm-icon-vocabulary.webp"}`;
}
