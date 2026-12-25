// Layout adapted from the supplied Figma frame. The fixed canvas preserves scientific diagram geometry.
import { FrameButton, type FigmaPageProps } from "./frameShared";
import img1 from "../figma-assets/596e06896e28ee8f.svg";
import imgActive from "../figma-assets/aca7d33e231311e2.svg";
import imgRoughErBoundRibosomeTranslocation from "../figma-assets/9c863954a450fe1b.svg";
export default function Note05({ activate, primary, progress }: FigmaPageProps) {
  return (
    <div className="f0" data-node-id="1:755" data-name="01.05 / Конспект · Как белок поступает в ЭПР?">
      <p className="f115" data-node-id="1:756">
        01 / ОБУЧЕНИЕ · КОНСПЕКТ 05 / 16
      </p>
      <p className="f116" data-node-id="1:757">
        Как белок поступает в ЭПР?
      </p>
      <p className="f117" data-node-id="1:758">
        Синтез и поступление растущей цепи частично происходят одновременно.
      </p>
      <a className="f96" data-node-id="1:759" data-name="Назад" href="/level2/notes/04" onClick={(event) => { event.preventDefault(); activate("/level2/notes/04"); }}>
        <p className="f131" data-node-id="1:760">
          ← Назад
        </p>
      </a>
      <FrameButton className="f97"  onClick={primary} />
      <div className="f1" data-node-id="1:762" data-name="Шапка / 0 из 4">
        <a className="f64" data-node-id="1:763" href="/level2" onClick={(event) => { event.preventDefault(); activate("/level2"); }}>
          <p className="f5" role="link" tabIndex={0} onClick={() => activate("/level2")} onKeyDown={(event) => { if (event.key === "Enter") activate("/level2"); }}>CELL LAB</p>
        </a>
        <p className="f3" data-node-id="1:764">
          Почта клетки
        </p>
        <a className="f4" data-node-id="1:765" href="/atlas" onClick={(event) => { event.preventDefault(); activate("/atlas"); }}>
          <p className="f5">Атлас клетки</p>
        </a>
        <a className="f6" data-node-id="1:766" href="/level2/progress" onClick={(event) => { event.preventDefault(); activate("/level2/progress"); }}>
          <p className="f5">Мой прогресс</p>
        </a>
        <div className="f7" data-node-id="1:767" data-name="Прогресс 1">
          <img alt="" className="f8" src={progress > 0 ? imgActive : img1} />
        </div>
        <div className="f9" data-node-id="1:768" data-name="Прогресс 2">
          <img alt="" className="f8" src={progress > 1 ? imgActive : img1} />
        </div>
        <div className="f10" data-node-id="1:769" data-name="Прогресс 3">
          <img alt="" className="f8" src={progress > 2 ? imgActive : img1} />
        </div>
        <div className="f11" data-node-id="1:770" data-name="Прогресс 4">
          <img alt="" className="f8" src={progress > 3 ? imgActive : img1} />
        </div>
        <a className="f12" data-node-id="1:771" href="/level2/path" onClick={(event) => { event.preventDefault(); activate("/level2/path"); }}>
          <p className="f5">Путь белка</p>
        </a>
      </div>
      <div className="f179" data-node-id="1:772" data-name="Поперечный разрез ЭПР">
        <div className="f180" data-node-id="1:773" data-name="SVG / Рибосома и ЭПР">
          <div className="f181" data-node-id="I1:773;1:3730" data-name="rough-er-bound-ribosome-translocation">
            <div className="f74">
              <img alt="" className="f40" src={imgRoughErBoundRibosomeTranslocation} />
            </div>
          </div>
        </div>
        <p className="f182" data-node-id="1:774">
          Цитозоль
        </p>
        <p className="f183" data-node-id="1:775">
          Мембрана ЭПР
        </p>
        <p className="f184" data-node-id="1:776">
          Просвет ЭПР
        </p>
        <p className="f185" data-node-id="1:777">
          Сигнал растущей цепи распознаёт частица SRP. Комплекс направляется к ЭПР; цепь поступает в просвет через белковый канал.
        </p>
      </div>
      <div className="f186" data-node-id="1:778" data-name="Три события">
        <p className="f187" data-node-id="1:779">
          Одновременно с синтезом
        </p>
        <div className="f188" data-node-id="1:780" data-name="Шаг 0">
          <p className="f189" data-node-id="1:781">
            01
          </p>
          <p className="f190" data-node-id="1:782">
            Начало трансляции в цитозоле
          </p>
        </div>
        <div className="f191" data-node-id="1:783" data-name="Шаг 1">
          <p className="f189" data-node-id="1:784">
            02
          </p>
          <p className="f190" data-node-id="1:785">
            Распознавание сигнала ЭПР
          </p>
        </div>
        <div className="f192" data-node-id="1:786" data-name="Шаг 2">
          <p className="f189" data-node-id="1:787">
            03
          </p>
          <p className="f190" data-node-id="1:788">
            Связывание с мембраной и перенос цепи
          </p>
        </div>
        <p className="f193" data-node-id="1:789">
          Свободные и связанные рибосомы — не разные типы рибосом.
        </p>
      </div>
    </div>
  );
}
