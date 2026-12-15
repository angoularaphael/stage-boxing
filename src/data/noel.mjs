/* Offres de Noël 2026 (abonnements Boxing Center, vendus par la boutique officielle) — seule source pour ce site.
   NOEL_FIN est l'unique date : rien n'est posé au build après elle, et la tête éteint tout après minuit le 31. */
export const NOEL_FIN = "2026-12-31T23:59:59+01:00";
export const noelActif = (t = Date.now()) => t < Date.parse(NOEL_FIN);
export const lienNoel = (medium) =>
  `https://boutique.boxingcenter.fr/offre-noel?utm_source=stage.boxingcenter.fr&utm_medium=${medium}&utm_campaign=noel-2026`;
