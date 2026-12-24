// Assets taken from the shared "Échange" Drive folder (UPSA HydraFizz master files).
// Only brand-neutral material is used: pack-free crops of the studio sweeps from the
// product key visuals, and the UPSA pictograms with their French labels removed.
// No HydraFizz packaging, names or ingredient text appears on the HydraMax site.

import daily from './assets/bg/daily.jpg'
import sport from './assets/bg/sport.jpg'
import boost from './assets/bg/boost.jpg'
import zero from './assets/bg/zero.jpg'
import lemon from './assets/bg/lemon.jpg'
import detox from './assets/bg/detox.jpg'
import skin from './assets/bg/skin.jpg'
import range from './assets/bg/range.jpg'
import rangeWide from './assets/bg/range-wide.jpg'

import effort from './assets/icons/icon-effort.png'
import heat from './assets/icons/icon-heat.png'
import wellbeing from './assets/icons/icon-wellbeing.png'
import detoxIcon from './assets/icons/icon-detox.png'
import fatigue from './assets/icons/icon-fatigue.png'
import recovery from './assets/icons/icon-recovery.png'
import travel from './assets/icons/icon-travel.png'

export const backdrops = {
  daily,
  sport,
  boost,
  'zero-sugar': zero,
  lemon,
  detox,
  skin,
  range,
  rangeWide,
}

export const icons = { effort, heat, wellbeing, detox: detoxIcon, fatigue, recovery, travel }

// Which pictogram reads best for each formula's moment.
export const productIcon = {
  daily: 'heat',
  sport: 'effort',
  boost: 'fatigue',
  'zero-sugar': 'wellbeing',
  lemon: 'heat',
  detox: 'detox',
  skin: 'wellbeing',
}

export function Picto({ name, className = '' }) {
  return <i className={'picto ' + className} style={{ '--m': `url(${icons[name]})` }} aria-hidden="true" />
}
