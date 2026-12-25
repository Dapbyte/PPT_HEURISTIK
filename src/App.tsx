import { ALL_SLIDES_META } from './data/deckData'
import { Deck, type SlideEntry } from './engine/Deck'
import { SectionCover } from './slides/SectionCover'
import { Slide01Cover } from './slides/Slide01Cover'
import { Slide02Team } from './slides/Slide02Team'
import { Slide03Contents } from './slides/Slide03Contents'
import { Slide04Manual } from './slides/Slide04Manual'
import { Slide05Questions } from './slides/Slide05Questions'
import { Slide06Gap } from './slides/Slide06Gap'
import { Slide07Pipeline } from './slides/Slide07Pipeline'
import { Slide08Datasets } from './slides/Slide08Datasets'
import { Slide09Split } from './slides/Slide09Split'
import { Slide10Xception } from './slides/Slide10Xception'
import { Slide11Training } from './slides/Slide11Training'
import { Slide12Pso } from './slides/Slide12Pso'
import { SlidePsoManual } from './slides/SlidePsoManual'
import { SlideImplementation } from './slides/SlideImplementation'
import { Slide13Ensemble } from './slides/Slide13Ensemble'
import { Slide14CrossVal } from './slides/Slide14CrossVal'
import { Slide15Isic } from './slides/Slide15Isic'
import { Slide16Generalization } from './slides/Slide16Generalization'
import { Slide17GradCam } from './slides/Slide17GradCam'
import { Slide18Comparison } from './slides/Slide18Comparison'
import { Slide19Limits } from './slides/Slide19Limits'
import { Slide20Conclusion } from './slides/Slide20Conclusion'
import { Slide21Thanks } from './slides/Slide21Thanks'

function CoverLatarBelakang() {
  return <SectionCover index={0} num="01" titleLead="Latar " titleAccent="Belakang" />
}

function CoverDataMetode() {
  return <SectionCover index={1} num="02" titleLead="Data & " titleAccent="Metode" />
}

function CoverHasilPengujian() {
  return <SectionCover index={2} num="03" titleLead="Hasil " titleAccent="Pengujian" />
}

function CoverEvaluasiKesimpulan() {
  return <SectionCover index={3} num="04" titleLead="Evaluasi & " titleAccent="Kesimpulan" />
}

const COMPONENTS = [
  Slide01Cover,
  Slide02Team,
  Slide03Contents,
  CoverLatarBelakang,
  Slide04Manual,
  Slide05Questions,
  Slide06Gap,
  CoverDataMetode,
  Slide07Pipeline,
  Slide08Datasets,
  Slide09Split,
  Slide10Xception,
  Slide11Training,
  Slide12Pso,
  SlidePsoManual,
  SlideImplementation,
  CoverHasilPengujian,
  Slide13Ensemble,
  Slide14CrossVal,
  Slide15Isic,
  Slide16Generalization,
  CoverEvaluasiKesimpulan,
  Slide17GradCam,
  Slide18Comparison,
  Slide19Limits,
  Slide20Conclusion,
  Slide21Thanks,
]

const SLIDES: SlideEntry[] = ALL_SLIDES_META.map((meta, idx) => ({
  meta,
  component: COMPONENTS[idx],
}))

export function App() {
  return <Deck slides={SLIDES} />
}
