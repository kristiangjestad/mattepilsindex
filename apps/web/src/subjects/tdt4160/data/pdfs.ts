import { lectures } from './lectures'

// Filnavnene i R2 følger de faste ID-ene for opptakene.
export const pdfs = lectures.filter((l) => l.kind !== 'oving').map((l) => ({
  ...l,
  url: `https://files.mattepils.no/tdt4160-h26/${l.id}.pdf`,
}))
