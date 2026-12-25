// Layout adapted from the supplied Figma frame. The fixed canvas preserves scientific diagram geometry.
import { FrameButton, type FigmaPageProps } from "./frameShared";
import img1 from "../figma-assets/596e06896e28ee8f.svg";
import imgActive from "../figma-assets/aca7d33e231311e2.svg";
import imgGroup from "../figma-assets/bae847663fc658e0.svg";
export default function Note04({ activate, primary, progress }: FigmaPageProps) {
  return (
    <div className="f0" data-node-id="1:519" data-name="01.04 / Конспект · Как рибосома синтезирует белок?">
      <p className="f115" data-node-id="1:520">
        01 / ОБУЧЕНИЕ · КОНСПЕКТ 04 / 16
      </p>
      <p className="f116" data-node-id="1:521">
        Как рибосома синтезирует белок?
      </p>
      <p className="f117" data-node-id="1:522">
        Трансляция связывает информацию мРНК и последовательность аминокислот.
      </p>
      <a className="f96" data-node-id="1:523" data-name="Назад" href="/level2/notes/03" onClick={(event) => { event.preventDefault(); activate("/level2/notes/03"); }}>
        <p className="f131" data-node-id="1:524">
          ← Назад
        </p>
      </a>
      <FrameButton className="f97"  onClick={primary} />
      <div className="f1" data-node-id="1:526" data-name="Шапка / 0 из 4">
        <a className="f64" data-node-id="1:527" href="/level2" onClick={(event) => { event.preventDefault(); activate("/level2"); }}>
          <p className="f5" role="link" tabIndex={0} onClick={() => activate("/level2")} onKeyDown={(event) => { if (event.key === "Enter") activate("/level2"); }}>CELL LAB</p>
        </a>
        <p className="f3" data-node-id="1:528">
          Почта клетки
        </p>
        <a className="f4" data-node-id="1:529" href="/atlas" onClick={(event) => { event.preventDefault(); activate("/atlas"); }}>
          <p className="f5">Атлас клетки</p>
        </a>
        <a className="f6" data-node-id="1:530" href="/level2/progress" onClick={(event) => { event.preventDefault(); activate("/level2/progress"); }}>
          <p className="f5">Мой прогресс</p>
        </a>
        <div className="f7" data-node-id="1:531" data-name="Прогресс 1">
          <img alt="" className="f8" src={progress > 0 ? imgActive : img1} />
        </div>
        <div className="f9" data-node-id="1:532" data-name="Прогресс 2">
          <img alt="" className="f8" src={progress > 1 ? imgActive : img1} />
        </div>
        <div className="f10" data-node-id="1:533" data-name="Прогресс 3">
          <img alt="" className="f8" src={progress > 2 ? imgActive : img1} />
        </div>
        <div className="f11" data-node-id="1:534" data-name="Прогресс 4">
          <img alt="" className="f8" src={progress > 3 ? imgActive : img1} />
        </div>
        <a className="f12" data-node-id="1:535" href="/level2/path" onClick={(event) => { event.preventDefault(); activate("/level2/path"); }}>
          <p className="f5">Путь белка</p>
        </a>
      </div>
      <div className="f146" data-node-id="1:536" data-name="Рибосома">
        <p className="f147" data-node-id="1:537">
          Рибосома считывает мРНК
        </p>
        <div className="f148" data-node-id="1:538" data-name="SVG / Трансляция · мРНК, тРНК и полипептид">
          <div className="f149" data-node-id="1:539" data-name="Group">
            <div className="f150">
              <img alt="" className="f40" src={imgGroup} />
            </div>
          </div>
          <div className="f151" data-node-id="1:581" data-name="Group">
            <p className="f152" data-node-id="1:582">
              Большая
            </p>
            <p className="f153" data-node-id="1:583">
              субъединица
            </p>
            <p className="f154" data-node-id="1:584">
              тРНК
            </p>
            <p className="f155" data-node-id="1:585">
              мРНК
            </p>
            <p className="f156" data-node-id="1:586">
              Малая субъединица
            </p>
            <p className="f157" data-node-id="1:587">
              Растущая цепь
            </p>
            <p className="f158" data-node-id="1:588">
              UAC
            </p>
            <p className="f159" data-node-id="1:589">
              CGA
            </p>
            <p className="f160" data-node-id="1:590">
              CUU
            </p>
            <p className="f161" data-node-id="1:591">
              AUG
            </p>
            <p className="f162" data-node-id="1:592">
              GCU
            </p>
            <p className="f163" data-node-id="1:593">
              GAA
            </p>
          </div>
        </div>
        <p className="f164" data-node-id="1:594">
          Большая и малая субъединицы работают вместе. тРНК доставляют аминокислоты, которые соединяются в растущую полипептидную цепь.
        </p>
        <div className="f165" data-node-id="1:595" data-name="Кодон AUG">
          <p className="f166" data-node-id="1:596">
            AUG → Мет
          </p>
        </div>
        <div className="f167" data-node-id="1:597" data-name="Кодон GCU">
          <p className="f166" data-node-id="1:598">
            GCU → Ала
          </p>
        </div>
        <div className="f168" data-node-id="1:599" data-name="Кодон GAA">
          <p className="f166" data-node-id="1:600">
            GAA → Глу
          </p>
        </div>
        <div className="f169" data-node-id="1:601" data-name="Кодон UGG">
          <p className="f166" data-node-id="1:602">
            UGG → Трп
          </p>
        </div>
      </div>
      <div className="f170" data-node-id="1:603" data-name="Факт / Субъединицы">
        <p className="f171" data-node-id="1:604">
          2
        </p>
        <p className="f172" data-node-id="1:605">
          Субъединицы
        </p>
        <p className="f173" data-node-id="1:606">
          Большая и малая
        </p>
      </div>
      <div className="f174" data-node-id="1:607" data-name="Факт / Нуклеотида">
        <p className="f175" data-node-id="1:608">
          3
        </p>
        <p className="f176" data-node-id="1:609">
          Нуклеотида
        </p>
        <p className="f177" data-node-id="1:610">
          Один кодон мРНК
        </p>
      </div>
      <div className="f178" data-node-id="1:611" data-name="Факт / Аминокислот">
        <p className="f171" data-node-id="1:612">
          20
        </p>
        <p className="f172" data-node-id="1:613">
          Аминокислот
        </p>
        <p className="f173" data-node-id="1:614">
          Стандартный набор белкового синтеза
        </p>
      </div>
    </div>
  );
}
