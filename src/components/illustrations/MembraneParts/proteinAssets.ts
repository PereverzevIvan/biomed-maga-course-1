// URL-адреса SVG-частей белков мембраны (UI-kit, узел 100:358).
// Подключаются как <image>, чтобы id градиентов каждого файла оставались изолированными.
import channelUrl from './svg/protein-transmembrane-channel.svg';
import extraUrl from './svg/protein-transmembrane-extra.svg';
import integralUrl from './svg/protein-integral.svg';
import peripheralCyto1Url from './svg/protein-peripheral-cytoplasmic-1.svg';
import peripheralCyto2Url from './svg/protein-peripheral-cytoplasmic-2.svg';
import peripheralCyto3Url from './svg/protein-peripheral-cytoplasmic-3.svg';
import peripheralExtra1Url from './svg/protein-peripheral-extracellular-1.svg';
import peripheralExtra2Url from './svg/protein-peripheral-extracellular-2.svg';

export const PROTEIN_URLS: Record<string, string> = {
  'protein-transmembrane-channel': channelUrl,
  'protein-transmembrane-extra': extraUrl,
  'protein-integral': integralUrl,
  'protein-peripheral-cytoplasmic-1': peripheralCyto1Url,
  'protein-peripheral-cytoplasmic-2': peripheralCyto2Url,
  'protein-peripheral-cytoplasmic-3': peripheralCyto3Url,
  'protein-peripheral-extracellular-1': peripheralExtra1Url,
  'protein-peripheral-extracellular-2': peripheralExtra2Url,
};