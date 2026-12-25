// Layout adapted from the supplied Figma frame. The fixed canvas preserves scientific diagram geometry.
import { FrameButton, type FigmaPageProps } from "./frameShared";
import img1 from "../figma-assets/596e06896e28ee8f.svg";
import imgActive from "../figma-assets/aca7d33e231311e2.svg";
import imgRoughErBoundRibosomeTranslocation from "../figma-assets/4ec7d9e781c4898e.svg";
import imgThreeGolgiCisternaeEntryExit from "../figma-assets/2315f554ce98b842.svg";
import imgPlasmaMembraneFullFusionAndCargoRelease from "../figma-assets/e25c1511e774d158.svg";
export default function Video({ activate, primary, progress }: FigmaPageProps) {
  return (
    <div className="f63" data-node-id="1:1948" data-name="01a · Видеолекция">
      <div className="f1" data-node-id="1:1949" data-name="Шапка / 0 из 4">
        <a className="f64" data-node-id="1:1950" href="/level2" onClick={(event) => { event.preventDefault(); activate("/level2"); }}>
          <p className="f5" role="link" tabIndex={0} onClick={() => activate("/level2")} onKeyDown={(event) => { if (event.key === "Enter") activate("/level2"); }}>CELL LAB</p>
        </a>
        <p className="f3" data-node-id="1:1951">
          Почта клетки
        </p>
        <a className="f4" data-node-id="1:1952" href="/atlas" onClick={(event) => { event.preventDefault(); activate("/atlas"); }}>
          <p className="f5">Атлас клетки</p>
        </a>
        <a className="f6" data-node-id="1:1953" href="/level2/progress" onClick={(event) => { event.preventDefault(); activate("/level2/progress"); }}>
          <p className="f5">Мой прогресс</p>
        </a>
        <div className="f7" data-node-id="1:1954" data-name="Прогресс 1">
          <img alt="" className="f8" src={progress > 0 ? imgActive : img1} />
        </div>
        <div className="f9" data-node-id="1:1955" data-name="Прогресс 2">
          <img alt="" className="f8" src={progress > 1 ? imgActive : img1} />
        </div>
        <div className="f10" data-node-id="1:1956" data-name="Прогресс 3">
          <img alt="" className="f8" src={progress > 2 ? imgActive : img1} />
        </div>
        <div className="f11" data-node-id="1:1957" data-name="Прогресс 4">
          <img alt="" className="f8" src={progress > 3 ? imgActive : img1} />
        </div>
        <a className="f12" data-node-id="1:1958" href="/level2/path" onClick={(event) => { event.preventDefault(); activate("/level2/path"); }}>
          <p className="f5">Путь белка</p>
        </a>
      </div>
      <p className="f65" data-node-id="1:1959">
        01 / ОБУЧЕНИЕ
      </p>
      <p className="f66" data-node-id="1:1960">
        Секреторный путь белка
      </p>
      <p className="f67" data-node-id="1:1961">
        Посмотри обзор или сразу открой мини-конспекты.
      </p>
      <div className="f68" data-node-id="1:1962" data-name="Обложка видеолекции">
        <div className="f69" data-node-id="1:1963">
          <p className="f70">От синтеза</p>
          <p className="f5">до секреции</p>
        </div>
        <div className="f71" data-node-id="1:1964" data-name="Кадр лекции">
          <div className="f72" data-node-id="1:1965" data-name="SVG / Рибосома и ЭПР">
            <div className="f73" data-node-id="I1:1965;1:3730" data-name="rough-er-bound-ribosome-translocation">
              <div className="f74">
                <img alt="" className="f40" src={imgRoughErBoundRibosomeTranslocation} />
              </div>
            </div>
          </div>
        </div>
        <div className="f75" data-node-id="1:1966" data-name="Кадр лекции">
          <div className="f72" data-node-id="1:1967" data-name="SVG / Цистерны Гольджи">
            <div className="f76" data-node-id="I1:1967;1:3779" data-name="three-golgi-cisternae-entry-exit">
              <div className="f77">
                <img alt="" className="f40" src={imgThreeGolgiCisternaeEntryExit} />
              </div>
            </div>
          </div>
        </div>
        <div className="f78" data-node-id="1:1968" data-name="Кадр лекции">
          <div className="f72" data-node-id="1:1969" data-name="SVG / Экзоцитоз">
            <div className="f79" data-node-id="I1:1969;1:3814" data-name="plasma-membrane-full-fusion-and-cargo-release">
              <div className="f80">
                <img alt="" className="f40" src={imgPlasmaMembraneFullFusionAndCargoRelease} />
              </div>
            </div>
          </div>
        </div>
        <p className="f81" data-node-id="1:1970">
          Видео пока не приложено — материал доступен в конспекте.
        </p>
      </div>
      <div className="f82" data-node-id="1:1971" data-name="Содержание">
        <div className="f83" data-node-id="1:1972" data-name="Видео">
          <p className="f84" data-node-id="1:1973">
            Видео
          </p>
        </div>
        <a className="f85" data-node-id="1:1974" data-name="Конспекты" href="/level2/notes" onClick={(event) => { event.preventDefault(); activate("/level2/notes"); }}>
          <p className="f86" data-node-id="1:1975">
            Конспекты
          </p>
        </a>
        <p className="f87" data-node-id="1:1976">
          В этом разделе
        </p>
        <p className="f88" data-node-id="1:1977">{`01   Рибосомы`}</p>
        <p className="f89" data-node-id="1:1978">{`02   Шероховатый ЭПР`}</p>
        <p className="f90" data-node-id="1:1979">{`03   Транспортная везикула`}</p>
        <p className="f91" data-node-id="1:1980">{`04   Аппарат Гольджи`}</p>
        <p className="f92" data-node-id="1:1981">{`05   Секреторная везикула`}</p>
        <p className="f93" data-node-id="1:1982">{`06   Плазматическая мембрана`}</p>
        <a className="f94" data-node-id="1:1983" data-name="Открыть конспекты" href="/level2/notes" onClick={(event) => { event.preventDefault(); activate("/level2/notes"); }}>
          <p className="f95" data-node-id="1:1984">
            Открыть конспекты
          </p>
        </a>
      </div>
      <a className="f96" data-node-id="1:1985" data-name="← Назад" href="/level2" onClick={(event) => { event.preventDefault(); activate("/level2"); }}>
        <p className="f86" data-node-id="1:1986">
          ← Назад
        </p>
      </a>
      <FrameButton className="f97" label="К конспектам  →"  onClick={primary} />
    </div>
  );
}
