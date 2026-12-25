import cama from './cama.png'
import camb from './camb.png'
import camc from './camc.png'
import camd from './camd.png'
import came from './came.png'
import camf from './camf.png'
import camg from './camg.png'
import camh from './camh.png'
import daffaCutout from './cutouts/daffa-cutout.png'
import dickyCutout from './cutouts/dicky-cutout.png'
import eaganCutout from './cutouts/eagan-cutout.png'
import faridCutout from './cutouts/farid-cutout.png'
import najwanCutout from './cutouts/najwan-cutout.png'
import lesi from './lesi.png'
import logo from './logo.png'

export const ASSETS = {
  cama,
  camb,
  camc,
  camd,
  came,
  camf,
  camg,
  camh,
  eagan: eaganCutout,
  daffa: daffaCutout,
  farid: faridCutout,
  najwan: najwanCutout,
  dicky: dickyCutout,
  lesi,
  logo,
} as const

export type AssetKey = keyof typeof ASSETS
