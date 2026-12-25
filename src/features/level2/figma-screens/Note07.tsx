// Layout adapted from the supplied Figma frame. The fixed canvas preserves scientific diagram geometry.
import { FrameButton, type FigmaPageProps } from "./frameShared";
import img1 from "../figma-assets/596e06896e28ee8f.svg";
import imgActive from "../figma-assets/aca7d33e231311e2.svg";
import imgDetachedDoubleMembraneTransportVesicle from "../figma-assets/2212378c011cacb4.svg";
export default function Note07({ activate, primary, progress }: FigmaPageProps) {
  return (
    <div className="f0" data-node-id="1:984" data-name="01.07 / Конспект · Что такое транспортная везикула?">
      <p className="f115" data-node-id="1:985">
        01 / ОБУЧЕНИЕ · КОНСПЕКТ 07 / 16
      </p>
      <p className="f116" data-node-id="1:986">
        Что такое транспортная везикула?
      </p>
      <p className="f117" data-node-id="1:987">
        Мембранный пузырёк позволяет переносить вещества между компартментами.
      </p>
      <a className="f96" data-node-id="1:988" data-name="Назад" href="/level2/notes/06" onClick={(event) => { event.preventDefault(); activate("/level2/notes/06"); }}>
        <p className="f131" data-node-id="1:989">
          ← Назад
        </p>
      </a>
      <FrameButton className="f97"  onClick={primary} />
      <div className="f1" data-node-id="1:991" data-name="Шапка / 0 из 4">
        <a className="f64" data-node-id="1:992" href="/level2" onClick={(event) => { event.preventDefault(); activate("/level2"); }}>
          <p className="f5" role="link" tabIndex={0} onClick={() => activate("/level2")} onKeyDown={(event) => { if (event.key === "Enter") activate("/level2"); }}>CELL LAB</p>
        </a>
        <p className="f3" data-node-id="1:993">
          Почта клетки
        </p>
        <a className="f4" data-node-id="1:994" href="/atlas" onClick={(event) => { event.preventDefault(); activate("/atlas"); }}>
          <p className="f5">Атлас клетки</p>
        </a>
        <a className="f6" data-node-id="1:995" href="/level2/progress" onClick={(event) => { event.preventDefault(); activate("/level2/progress"); }}>
          <p className="f5">Мой прогресс</p>
        </a>
        <div className="f7" data-node-id="1:996" data-name="Прогресс 1">
          <img alt="" className="f8" src={progress > 0 ? imgActive : img1} />
        </div>
        <div className="f9" data-node-id="1:997" data-name="Прогресс 2">
          <img alt="" className="f8" src={progress > 1 ? imgActive : img1} />
        </div>
        <div className="f10" data-node-id="1:998" data-name="Прогресс 3">
          <img alt="" className="f8" src={progress > 2 ? imgActive : img1} />
        </div>
        <div className="f11" data-node-id="1:999" data-name="Прогресс 4">
          <img alt="" className="f8" src={progress > 3 ? imgActive : img1} />
        </div>
        <a className="f12" data-node-id="1:1000" href="/level2/path" onClick={(event) => { event.preventDefault(); activate("/level2/path"); }}>
          <p className="f5">Путь белка</p>
        </a>
      </div>
      <div className="f212" data-node-id="1:1001" data-name="Увеличенная везикула">
        <div className="f213" data-node-id="1:1002" data-name="SVG / Транспортная везикула">
          <div className="f214" data-node-id="I1:1002;1:3767" data-name="detached-double-membrane-transport-vesicle">
            <div className="f215">
              <img alt="" className="f40" src={imgDetachedDoubleMembraneTransportVesicle} />
            </div>
          </div>
        </div>
        <p className="f216" data-node-id="1:1003">
          Растворимый белок
        </p>
        <p className="f217" data-node-id="1:1004">
          Находится в просвете, а не свободно в цитозоле.
        </p>
        <p className="f218" data-node-id="1:1005">
          Схема условна, не в масштабе.
        </p>
      </div>
      <div className="f219" data-node-id="1:1006" data-name="Мембранный пузырёк">
        <p className="f220" data-node-id="1:1007">
          Мембранный пузырёк
        </p>
        <p className="f221" data-node-id="1:1008">
          Везикула ограничена липидным бислоем. Мембранные белки могут находиться в её мембране.
        </p>
      </div>
      <div className="f222" data-node-id="1:1009" data-name="Зачем нужна мембрана?">
        <p className="f223" data-node-id="1:1010">
          Зачем нужна мембрана?
        </p>
        <p className="f224" data-node-id="1:1011">
          Она отделяет внутреннее содержимое от цитозоля. При слиянии с принимающей мембраной содержимое поступает в её просвет.
        </p>
      </div>
    </div>
  );
}
