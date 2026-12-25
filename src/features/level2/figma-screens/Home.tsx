// Layout adapted from the supplied Figma frame. The fixed canvas preserves scientific diagram geometry.
import { FrameButton, type FigmaPageProps } from "./frameShared";
import img1 from "../figma-assets/596e06896e28ee8f.svg";
import imgActive from "../figma-assets/aca7d33e231311e2.svg";
import imgEllipse from "../figma-assets/7b68d8d435a65848.svg";
import imgSmallRibosomalSubunit from "../figma-assets/b735cab3cdf686b0.svg";
import imgLargeRibosomalSubunit from "../figma-assets/ed74fc46c416cda6.svg";
import imgMessengerRna from "../figma-assets/8dc6abdd8b6d6a7e.svg";
import imgTransferRnaLeft from "../figma-assets/9e013df2989ac18a.svg";
import imgTransferRnaRight from "../figma-assets/22b92502474a0990.svg";
import imgRoughErCutaway from "../figma-assets/d1aeb61015010541.svg";
import imgTranslocationChannel from "../figma-assets/f2ca6fb1db099757.svg";
import imgGrowingPolypeptide from "../figma-assets/3fe26522c2b3a431.svg";
import imgDirectionalFlow from "../figma-assets/79d08bb1ede35919.svg";
import imgTransportVesicle from "../figma-assets/c1cdfd5983835d60.svg";
import imgGolgiApparatus from "../figma-assets/76d2098b2d7e8ad5.svg";
export default function Home({ activate, primary, progress }: FigmaPageProps) {
  return (
    <div className="f0" data-node-id="1:228" data-name="00 · Введение">
      <div className="f1" data-node-id="1:229" data-name="Шапка / 0 из 4">
        <p className="f2" data-node-id="1:230" role="link" tabIndex={0} onClick={() => activate("/level2")} onKeyDown={(event) => { if (event.key === "Enter") activate("/level2"); }}>
          CELL LAB
        </p>
        <p className="f3" data-node-id="1:231">
          Почта клетки
        </p>
        <a className="f4" data-node-id="1:232" href="/atlas" onClick={(event) => { event.preventDefault(); activate("/atlas"); }}>
          <p className="f5">Атлас клетки</p>
        </a>
        <a className="f6" data-node-id="1:233" href="/level2/progress" onClick={(event) => { event.preventDefault(); activate("/level2/progress"); }}>
          <p className="f5">Мой прогресс</p>
        </a>
        <div className="f7" data-node-id="1:234" data-name="Прогресс 1">
          <img alt="" className="f8" src={progress > 0 ? imgActive : img1} />
        </div>
        <div className="f9" data-node-id="1:235" data-name="Прогресс 2">
          <img alt="" className="f8" src={progress > 1 ? imgActive : img1} />
        </div>
        <div className="f10" data-node-id="1:236" data-name="Прогресс 3">
          <img alt="" className="f8" src={progress > 2 ? imgActive : img1} />
        </div>
        <div className="f11" data-node-id="1:237" data-name="Прогресс 4">
          <img alt="" className="f8" src={progress > 3 ? imgActive : img1} />
        </div>
        <a className="f12" data-node-id="1:238" href="/level2/path" onClick={(event) => { event.preventDefault(); activate("/level2/path"); }}>
          <p className="f5">Путь белка</p>
        </a>
      </div>
      <p className="f13" data-node-id="1:239">
        ИНТЕРАКТИВНАЯ БИОЛОГИЯ / УРОВЕНЬ 02
      </p>
      <p className="f14" data-node-id="1:240">
        Почта клетки
      </p>
      <p className="f15" data-node-id="1:241">
        Проследи путь белка
      </p>
      <p className="f16" data-node-id="1:242">
        Узнай, как органеллы взаимодействуют при синтезе, обработке и выделении белка за пределы клетки.
      </p>
      <FrameButton className="f17" label="Начать игру  →"  onClick={primary} />
      <p className="f18" data-node-id="1:244">
        Для школьников средних и старших классов
      </p>
      <p className="f19" data-node-id="1:245">
        Задания
      </p>
      <div className="f20" data-node-id="1:246" data-name="Ellipse">
        <img alt="" className="f8" src={imgEllipse} />
      </div>
      <p className="f21" data-node-id="1:247">
        01
      </p>
      <p className="f22" data-node-id="1:248">
        Изучи основы
      </p>
      <p className="f23" data-node-id="1:249">
        Видео или мини-конспекты
      </p>
      <div className="f24" data-node-id="1:250" data-name="Ellipse">
        <img alt="" className="f8" src={imgEllipse} />
      </div>
      <p className="f25" data-node-id="1:251">
        02
      </p>
      <p className="f26" data-node-id="1:252">
        Открой путь белка
      </p>
      <p className="f27" data-node-id="1:253">
        6 процессов и их функции
      </p>
      <div className="f28" data-node-id="1:254" data-name="Ellipse">
        <img alt="" className="f8" src={imgEllipse} />
      </div>
      <p className="f29" data-node-id="1:255">
        03
      </p>
      <p className="f30" data-node-id="1:256">
        Пройди лабораторию
      </p>
      <p className="f31" data-node-id="1:257">
        6 этапов секреторного пути
      </p>
      <div className="f32" data-node-id="1:258" data-name="Ellipse">
        <img alt="" className="f8" src={imgEllipse} />
      </div>
      <p className="f33" data-node-id="1:259">
        04
      </p>
      <p className="f34" data-node-id="1:260">
        Проверь себя
      </p>
      <p className="f35" data-node-id="1:261">
        Результат и прогресс
      </p>
      <p className="f36" data-node-id="1:262">
        Показан типичный секреторный путь растворимого белка, а не всех белков клетки.
      </p>
      <div className="f37" data-node-id="1:263" data-name="Generated illustration">
        <div className="f38" data-node-id="1:264" data-name="small-ribosomal-subunit">
          <div className="f39">
            <img alt="" className="f40" src={imgSmallRibosomalSubunit} />
          </div>
        </div>
        <div className="f41" data-node-id="1:268" data-name="large-ribosomal-subunit">
          <div className="f42">
            <img alt="" className="f40" src={imgLargeRibosomalSubunit} />
          </div>
        </div>
        <div className="f43" data-node-id="1:273" data-name="messenger-rna">
          <div className="f44">
            <img alt="" className="f40" src={imgMessengerRna} />
          </div>
        </div>
        <div className="f45" data-node-id="1:278" data-name="transfer-rna-left">
          <div className="f46">
            <img alt="" className="f40" src={imgTransferRnaLeft} />
          </div>
        </div>
        <div className="f47" data-node-id="1:283" data-name="transfer-rna-right">
          <div className="f48">
            <img alt="" className="f40" src={imgTransferRnaRight} />
          </div>
        </div>
        <div className="f49" data-node-id="1:288" data-name="rough-er-cutaway">
          <div className="f50">
            <img alt="" className="f40" src={imgRoughErCutaway} />
          </div>
        </div>
        <div className="f51" data-node-id="1:293" data-name="translocation-channel">
          <div className="f52">
            <img alt="" className="f40" src={imgTranslocationChannel} />
          </div>
        </div>
        <div className="f53" data-node-id="1:297" data-name="growing-polypeptide">
          <div className="f54">
            <img alt="" className="f40" src={imgGrowingPolypeptide} />
          </div>
        </div>
        <div className="f55" data-node-id="1:304" data-name="directional-flow">
          <div className="f56">
            <img alt="" className="f40" src={imgDirectionalFlow} />
          </div>
        </div>
        <div className="f57" data-node-id="1:307" data-name="transport-vesicle">
          <div className="f58">
            <img alt="" className="f40" src={imgTransportVesicle} />
          </div>
        </div>
        <div className="f59" data-node-id="1:312" style={{ containerType: "size" }}>
          <div className="f60">
            <div className="f61" data-name="golgi-apparatus">
              <div className="f62">
                <img alt="" className="f40" src={imgGolgiApparatus} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
