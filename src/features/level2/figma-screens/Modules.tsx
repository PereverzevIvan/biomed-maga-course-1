// Layout adapted from the supplied Figma frame. The fixed canvas preserves scientific diagram geometry.
import { FrameButton, type FigmaPageProps } from "./frameShared";
import img1 from "../figma-assets/596e06896e28ee8f.svg";
import imgActive from "../figma-assets/aca7d33e231311e2.svg";
export default function Modules({ activate, primary, progress }: FigmaPageProps) {
  return (
    <div className="f0" data-node-id="1:420" data-name="01 · Оглавление *">
      <p className="f115" data-node-id="1:421">
        УРОВЕНЬ 02 / МОДУЛИ
      </p>
      <p className="f116" data-node-id="1:422">
        Лаборатория
      </p>
      <p className="f117" data-node-id="1:423">
        Шесть этапов секреторного пути. Изучи процесс, затем воспроизведи его на модели.
      </p>
      <div className="f118" data-node-id="1:424" data-name="Модули">
        <a className="f119" data-node-id="1:425" data-name="Модуль 1" href="/level2/notes/01" onClick={(event) => { event.preventDefault(); activate("/level2/notes/01"); }}>
          <p className="f120" data-node-id="1:426">
            МОДУЛЬ 01
          </p>
          <p className="f121" data-node-id="1:427">
            Синтез секретируемого белка
          </p>
          <p className="f122" data-node-id="1:428">
            Почему не все белки синтезируются на шероховатого ЭПР?
          </p>
          <div className="f123" data-node-id="1:429" data-name="Начать">
            <p className="f124" data-node-id="1:430">
              Начать
            </p>
          </div>
        </a>
        <a className="f125" data-node-id="1:431" data-name="Модуль 2" href="/level2/notes/05" onClick={(event) => { event.preventDefault(); activate("/level2/notes/05"); }}>
          <p className="f120" data-node-id="1:432">
            МОДУЛЬ 02
          </p>
          <p className="f121" data-node-id="1:433">
            Созревание белка в ЭПР
          </p>
          <p className="f122" data-node-id="1:434">
            Почему полипептидная цепь ещё не всегда функциональный белок?
          </p>
          <div className="f126" data-node-id="1:435" data-name="После предыдущего">
            <p className="f124" data-node-id="1:436">
              После предыдущего
            </p>
          </div>
        </a>
        <a className="f127" data-node-id="1:437" data-name="Модуль 3" href="/level2/notes/07" onClick={(event) => { event.preventDefault(); activate("/level2/notes/07"); }}>
          <p className="f120" data-node-id="1:438">
            МОДУЛЬ 03
          </p>
          <p className="f121" data-node-id="1:439">
            Везикулярный транспорт из ЭПР
          </p>
          <p className="f122" data-node-id="1:440">
            Как растворимый белок перемещается между мембранными органеллами?
          </p>
          <div className="f126" data-node-id="1:441" data-name="После предыдущего">
            <p className="f124" data-node-id="1:442">
              После предыдущего
            </p>
          </div>
        </a>
        <a className="f128" data-node-id="1:443" data-name="Модуль 4" href="/level2/notes/09" onClick={(event) => { event.preventDefault(); activate("/level2/notes/09"); }}>
          <p className="f120" data-node-id="1:444">
            МОДУЛЬ 04
          </p>
          <p className="f121" data-node-id="1:445">
            Модификация и сортировка в Гольджи
          </p>
          <p className="f122" data-node-id="1:446">
            Почему белки после ЭПР попадают в разные структуры?
          </p>
          <div className="f126" data-node-id="1:447" data-name="После предыдущего">
            <p className="f124" data-node-id="1:448">
              После предыдущего
            </p>
          </div>
        </a>
        <a className="f129" data-node-id="1:449" data-name="Модуль 5" href="/level2/notes/11" onClick={(event) => { event.preventDefault(); activate("/level2/notes/11"); }}>
          <p className="f120" data-node-id="1:450">
            МОДУЛЬ 05
          </p>
          <p className="f121" data-node-id="1:451">
            Транспорт секреторной везикулы
          </p>
          <p className="f122" data-node-id="1:452">
            От чего зависит направленное перемещение везикулы?
          </p>
          <div className="f126" data-node-id="1:453" data-name="После предыдущего">
            <p className="f124" data-node-id="1:454">
              После предыдущего
            </p>
          </div>
        </a>
        <a className="f130" data-node-id="1:455" data-name="Модуль 6" href="/level2/notes/13" onClick={(event) => { event.preventDefault(); activate("/level2/notes/13"); }}>
          <p className="f120" data-node-id="1:456">
            МОДУЛЬ 06
          </p>
          <p className="f121" data-node-id="1:457">
            Экзоцитоз
          </p>
          <p className="f122" data-node-id="1:458">
            Как белок выходит наружу, не пересекая липидный бислой?
          </p>
          <div className="f126" data-node-id="1:459" data-name="После предыдущего">
            <p className="f124" data-node-id="1:460">
              После предыдущего
            </p>
          </div>
        </a>
      </div>
      <a className="f96" data-node-id="1:461" data-name="Назад" href="/level2/match" onClick={(event) => { event.preventDefault(); activate("/level2/match"); }}>
        <p className="f131" data-node-id="1:462">
          ← Назад
        </p>
      </a>
      <FrameButton className="f97" label="Начать  →"  onClick={primary} />
      <div className="f1" data-node-id="1:464" data-name="Шапка / 0 из 4">
        <a className="f64" data-node-id="1:465" href="/level2" onClick={(event) => { event.preventDefault(); activate("/level2"); }}>
          <p className="f5" role="link" tabIndex={0} onClick={() => activate("/level2")} onKeyDown={(event) => { if (event.key === "Enter") activate("/level2"); }}>CELL LAB</p>
        </a>
        <p className="f3" data-node-id="1:466">
          Почта клетки
        </p>
        <a className="f4" data-node-id="1:467" href="/atlas" onClick={(event) => { event.preventDefault(); activate("/atlas"); }}>
          <p className="f5">Атлас клетки</p>
        </a>
        <a className="f6" data-node-id="1:468" href="/level2/progress" onClick={(event) => { event.preventDefault(); activate("/level2/progress"); }}>
          <p className="f5">Мой прогресс</p>
        </a>
        <div className="f7" data-node-id="1:469" data-name="Прогресс 1">
          <img alt="" className="f8" src={progress > 0 ? imgActive : img1} />
        </div>
        <div className="f9" data-node-id="1:470" data-name="Прогресс 2">
          <img alt="" className="f8" src={progress > 1 ? imgActive : img1} />
        </div>
        <div className="f10" data-node-id="1:471" data-name="Прогресс 3">
          <img alt="" className="f8" src={progress > 2 ? imgActive : img1} />
        </div>
        <div className="f11" data-node-id="1:472" data-name="Прогресс 4">
          <img alt="" className="f8" src={progress > 3 ? imgActive : img1} />
        </div>
        <a className="f12" data-node-id="1:473" href="/level2/path" onClick={(event) => { event.preventDefault(); activate("/level2/path"); }}>
          <p className="f5">Путь белка</p>
        </a>
      </div>
    </div>
  );
}
