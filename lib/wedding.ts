export const wedding = {
  bride: 'Giuliana',
  groom: 'Mauro',
  dateLabel: 'Sabato 5 giugno 2027',
  shortDate: '05 · 06 · 2027',
  city: 'Roma',
  rsvpDeadline: '30 aprile 2027',
  venue: {
    name: 'The Boat by Gregory’s',
    address: 'Lungotevere Arnaldo da Brescia, Roma',
    tagline: 'Sul Tevere, a pochi passi da Piazza del Popolo.',
    description:
      'Uno storico galleggiante, con un’atmosfera sospesa nel tempo, tra il fascino della Roma d’epoca e una magica terrazza sul fiume.',
  },
  schedule: [
    {
      time: '18.00',
      approx: false,
      title: 'Arrivo degli ospiti',
      note: 'Sarete accolti da musica, bollicina di benvenuto e amuse bouche in terrazza. Raccomandiamo la massima puntualità, per non perdervi cose belle.',
    },
    { time: '18.30', approx: true, title: 'Arrivo degli sposi', note: '' },
    { time: '18.45', approx: true, title: 'Cerimonia simbolica', note: 'In terrazza, con vista sul fiume.' },
    { time: '19.45', approx: true, title: 'Una sorpresa per tutti voi', note: 'Non possiamo svelarvi di più…' },
    {
      time: '21.00',
      approx: true,
      title: 'Cena con servizio a braccio',
      note: 'Siete liberi di girare tra tavoli e divanetti, accompagnati da musica dal vivo tra una portata e l’altra.',
    },
    { time: '22.30', approx: true, title: 'Musica dance', note: 'Ci scateniamo in pista!' },
  ],
  story: [
    {
      title: 'Come ci siamo conosciuti',
      text: 'Una serata d’estate leggera e danzereccia, in un locale che si chiamava “Sofia”.',
    },
    {
      title: 'Il momento in cui abbiamo capito',
      text: 'Un bacio improvviso un’estate a Piazza Navona, un abbraccio intenso a un Capodanno.',
    },
    {
      title: 'E adesso, in tre',
      text: 'Poi ci siamo sentiti pronti a costruire insieme, e un primo dell’anno è arrivata nostra figlia Sofia. Oggi tutto ritorna: Il centro di Roma, l’estate, noi tre e una festa con gli amici più cari.',
    },
  ],
  honeymoon: {
    holder: 'Mauro Panetta',
    iban: 'IT66 F030 6905 1311 0000 0000 939',
    bank: 'Intesa Sanpaolo',
    causale: 'Matrimonio Giuliana e Mauro',
    paypalEmail: 'gmelandri.psic@gmail.com',
  },
} as const

export function mapsUrl(venue: string, address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue}, ${address}`)}`
}
