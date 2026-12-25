// Layout adapted from the supplied Figma frame. The fixed canvas preserves scientific diagram geometry.
import { FrameButton, type FigmaPageProps } from "./frameShared";
import img1 from "../figma-assets/596e06896e28ee8f.svg";
import imgActive from "../figma-assets/aca7d33e231311e2.svg";
export default function Note01({ activate, primary, progress }: FigmaPageProps) {
  return (
    <div className="f0" data-node-id="1:474" data-name="01.01 / Конспект · Куда направляются белки?">
      <p className="f115" data-node-id="1:475">
        01 / ОБУЧЕНИЕ · КОНСПЕКТ 01 / 16
      </p>
      <p className="f116" data-node-id="1:476">
        Куда направляются белки?
      </p>
      <p className="f117" data-node-id="1:477">
        Назначение белка определяет его дальнейший путь.
      </p>
      <a className="f96" data-node-id="1:478" data-name="Назад" href="/level2/notes" onClick={(event) => { event.preventDefault(); activate("/level2/notes"); }}>
        <p className="f131" data-node-id="1:479">
          ← Назад
        </p>
      </a>
      <FrameButton className="f97"  onClick={primary} />
      <div className="f1" data-node-id="1:481" data-name="Шапка / 0 из 4">
        <a className="f64" data-node-id="1:482" href="/level2" onClick={(event) => { event.preventDefault(); activate("/level2"); }}>
          <p className="f5" role="link" tabIndex={0} onClick={() => activate("/level2")} onKeyDown={(event) => { if (event.key === "Enter") activate("/level2"); }}>CELL LAB</p>
        </a>
        <p className="f3" data-node-id="1:483">
          Почта клетки
        </p>
        <a className="f4" data-node-id="1:484" href="/atlas" onClick={(event) => { event.preventDefault(); activate("/atlas"); }}>
          <p className="f5">Атлас клетки</p>
        </a>
        <a className="f6" data-node-id="1:485" href="/level2/progress" onClick={(event) => { event.preventDefault(); activate("/level2/progress"); }}>
          <p className="f5">Мой прогресс</p>
        </a>
        <div className="f7" data-node-id="1:486" data-name="Прогресс 1">
          <img alt="" className="f8" src={progress > 0 ? imgActive : img1} />
        </div>
        <div className="f9" data-node-id="1:487" data-name="Прогресс 2">
          <img alt="" className="f8" src={progress > 1 ? imgActive : img1} />
        </div>
        <div className="f10" data-node-id="1:488" data-name="Прогресс 3">
          <img alt="" className="f8" src={progress > 2 ? imgActive : img1} />
        </div>
        <div className="f11" data-node-id="1:489" data-name="Прогресс 4">
          <img alt="" className="f8" src={progress > 3 ? imgActive : img1} />
        </div>
        <a className="f12" data-node-id="1:490" href="/level2/path" onClick={(event) => { event.preventDefault(); activate("/level2/path"); }}>
          <p className="f5">Путь белка</p>
        </a>
      </div>
      <div className="f132" data-node-id="1:491" data-name="Не все белки проходят секреторный путь">
        <p className="f133" data-node-id="1:492">
          Не все белки проходят секреторный путь
        </p>
        <p className="f134" data-node-id="1:493">
          Большинство белков животной клетки синтезируется на цитозольных рибосомах. Сигналы адресации могут располагаться в разных частях белка.
        </p>
      </div>
      <div className="f135" data-node-id="1:494" data-name="Без поступления в ЭПР">
        <p className="f136" data-node-id="1:495">
          Без поступления в ЭПР
        </p>
        <p className="f137" data-node-id="1:496">
          Примеры дальнейших направлений
        </p>
        <div className="f138" data-node-id="1:497" data-name="Направление 0">
          <p className="f139" data-node-id="1:498">
            01
          </p>
          <p className="f140" data-node-id="1:499">
            Цитозоль — ферменты гликолиза
          </p>
        </div>
        <div className="f141" data-node-id="1:500" data-name="Направление 1">
          <p className="f139" data-node-id="1:501">
            02
          </p>
          <p className="f140" data-node-id="1:502">
            Ядро — многие регуляторные белки
          </p>
        </div>
        <div className="f142" data-node-id="1:503" data-name="Направление 2">
          <p className="f139" data-node-id="1:504">
            03
          </p>
          <p className="f140" data-node-id="1:505">
            Митохондрии — многие импортируемые белки
          </p>
        </div>
        <p className="f143" data-node-id="1:506">
          В растительных клетках часть белков направляется в хлоропласты.
        </p>
      </div>
      <div className="f144" data-node-id="1:507" data-name="С поступлением в ЭПР">
        <p className="f136" data-node-id="1:508">
          С поступлением в ЭПР
        </p>
        <p className="f137" data-node-id="1:509">
          Примеры дальнейших направлений
        </p>
        <div className="f145" data-node-id="1:510" data-name="Направление 0">
          <p className="f139" data-node-id="1:511">
            01
          </p>
          <p className="f140" data-node-id="1:512">
            Секреция — растворимые белки
          </p>
        </div>
        <div className="f141" data-node-id="1:513" data-name="Направление 1">
          <p className="f139" data-node-id="1:514">
            02
          </p>
          <p className="f140" data-node-id="1:515">
            Мембрана — мембранные белки
          </p>
        </div>
        <div className="f142" data-node-id="1:516" data-name="Направление 2">
          <p className="f139" data-node-id="1:517">
            03
          </p>
          <p className="f140" data-node-id="1:518">
            Лизосомы — ферменты через эндосомы
          </p>
        </div>
      </div>
    </div>
  );
}
