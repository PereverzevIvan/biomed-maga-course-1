// Layout adapted from the supplied Figma frame. The fixed canvas preserves scientific diagram geometry.
import { FrameButton, type FigmaPageProps } from "./frameShared";
import img1 from "../figma-assets/596e06896e28ee8f.svg";
import imgActive from "../figma-assets/aca7d33e231311e2.svg";
export default function NotesMenu({ activate, primary, progress }: FigmaPageProps) {
  return (
    <div className="f63" data-node-id="1:4250" data-name="01b · Мини-конспекты">
      <div className="f1" data-node-id="1:4251" data-name="Шапка / 0 из 4">
        <a className="f64" data-node-id="1:4252" href="/level2" onClick={(event) => { event.preventDefault(); activate("/level2"); }}>
          <p className="f5" role="link" tabIndex={0} onClick={() => activate("/level2")} onKeyDown={(event) => { if (event.key === "Enter") activate("/level2"); }}>CELL LAB</p>
        </a>
        <p className="f3" data-node-id="1:4253">
          Почта клетки
        </p>
        <a className="f4" data-node-id="1:4254" href="/atlas" onClick={(event) => { event.preventDefault(); activate("/atlas"); }}>
          <p className="f5">Атлас клетки</p>
        </a>
        <a className="f6" data-node-id="1:4255" href="/level2/progress" onClick={(event) => { event.preventDefault(); activate("/level2/progress"); }}>
          <p className="f5">Мой прогресс</p>
        </a>
        <div className="f7" data-node-id="1:4256" data-name="Прогресс 1">
          <img alt="" className="f8" src={progress > 0 ? imgActive : img1} />
        </div>
        <div className="f9" data-node-id="1:4257" data-name="Прогресс 2">
          <img alt="" className="f8" src={progress > 1 ? imgActive : img1} />
        </div>
        <div className="f10" data-node-id="1:4258" data-name="Прогресс 3">
          <img alt="" className="f8" src={progress > 2 ? imgActive : img1} />
        </div>
        <div className="f11" data-node-id="1:4259" data-name="Прогресс 4">
          <img alt="" className="f8" src={progress > 3 ? imgActive : img1} />
        </div>
        <a className="f12" data-node-id="1:4260" href="/level2/path" onClick={(event) => { event.preventDefault(); activate("/level2/path"); }}>
          <p className="f5">Путь белка</p>
        </a>
      </div>
      <p className="f65" data-node-id="1:4261">
        01 / ОБУЧЕНИЕ
      </p>
      <p className="f66" data-node-id="1:4262">
        Мини-конспект для ученика
      </p>
      <p className="f67" data-node-id="1:4263">
        16 страниц теории: от информации в ДНК до секреции. Шесть основных этапов лаборатории.
      </p>
      <a className="f98" data-node-id="1:4264" data-name="Видео" href="/level2/overview" onClick={(event) => { event.preventDefault(); activate("/level2/overview"); }}>
        <p className="f99" data-node-id="1:4265">
          Видео
        </p>
      </a>
      <div className="f100" data-node-id="1:4266" data-name="Конспект">
        <p className="f101" data-node-id="1:4267">
          Конспект
        </p>
      </div>
      <a className="f102" data-node-id="1:4268" data-name="Конспект 1" href="/level2/notes/01" onClick={(event) => { event.preventDefault(); activate("/level2/notes/01"); }}>
        <p className="f103" data-node-id="1:4269">
          Синтез и ЭПР
        </p>
        <p className="f104" data-node-id="1:4270">
          Рибосома синтезирует цепь по мРНК. Сигнал направляет комплекс к ЭПР; цепь поступает в просвет в процессе синтеза.
        </p>
        <p className="f105" data-node-id="1:4271">{`Подробнее  →`}</p>
      </a>
      <a className="f106" data-node-id="1:4272" data-name="Конспект 2" href="/level2/notes/06" onClick={(event) => { event.preventDefault(); activate("/level2/notes/06"); }}>
        <p className="f103" data-node-id="1:4273">
          Созревание белка
        </p>
        <p className="f104" data-node-id="1:4274">
          В ЭПР происходит сворачивание, начальная модификация и контроль качества. Гликозилирование характерно не для всех белков.
        </p>
        <p className="f105" data-node-id="1:4275">{`Подробнее  →`}</p>
      </a>
      <a className="f107" data-node-id="1:4276" data-name="Конспект 3" href="/level2/notes/07" onClick={(event) => { event.preventDefault(); activate("/level2/notes/07"); }}>
        <p className="f103" data-node-id="1:4277">
          Везикулярный транспорт
        </p>
        <p className="f104" data-node-id="1:4278">
          Везикула отпочковывается от ЭПР, переносит белок внутри себя и сливается с принимающей мембраной.
        </p>
        <p className="f105" data-node-id="1:4279">{`Подробнее  →`}</p>
      </a>
      <a className="f108" data-node-id="1:4280" data-name="Конспект 4" href="/level2/notes/09" onClick={(event) => { event.preventDefault(); activate("/level2/notes/09"); }}>
        <p className="f103" data-node-id="1:4281">
          Аппарат Гольджи
        </p>
        <p className="f104" data-node-id="1:4282">
          Продолжаются модификация и сортировка белков. Дальнейшее направление определяется назначением белка.
        </p>
        <p className="f105" data-node-id="1:4283">{`Подробнее  →`}</p>
      </a>
      <a className="f109" data-node-id="1:4284" data-name="Конспект 5" href="/level2/notes/11" onClick={(event) => { event.preventDefault(); activate("/level2/notes/11"); }}>
        <p className="f103" data-node-id="1:4285">
          Секреторная везикула
        </p>
        <p className="f104" data-node-id="1:4286">
          Белок перемещается к поверхности клетки. В направленном транспорте могут участвовать цитоскелет и моторные белки.
        </p>
        <p className="f105" data-node-id="1:4287">{`Подробнее  →`}</p>
      </a>
      <a className="f110" data-node-id="1:4288" data-name="Конспект 6" href="/level2/notes/13" onClick={(event) => { event.preventDefault(); activate("/level2/notes/13"); }}>
        <p className="f103" data-node-id="1:4289">
          Экзоцитоз
        </p>
        <p className="f104" data-node-id="1:4290">
          Мембраны сливаются, растворимое содержимое выходит во внеклеточную среду.
        </p>
        <p className="f105" data-node-id="1:4291">{`Подробнее  →`}</p>
      </a>
      <a className="f96" data-node-id="1:4292" data-name="← Назад" href="/level2/overview" onClick={(event) => { event.preventDefault(); activate("/level2/overview"); }}>
        <p className="f86" data-node-id="1:4293">
          ← Назад
        </p>
      </a>
      <FrameButton className="f97" label="Начать конспекты  →"  onClick={primary} />
      <a className="f111" data-node-id="1:4295" data-name="Введение · ДНК и мРНК" href="/level2/notes/02" onClick={(event) => { event.preventDefault(); activate("/level2/notes/02"); }}>
        <p className="f112" data-node-id="1:4296">
          ДНК и мРНК · введение →
        </p>
      </a>
      <a className="f113" data-node-id="1:4297" data-name="Виды секреции · справка" href="/level2/notes/14" onClick={(event) => { event.preventDefault(); activate("/level2/notes/14"); }}>
        <p className="f114" data-node-id="1:4298">
          Виды секреции →
        </p>
      </a>
    </div>
  );
}
