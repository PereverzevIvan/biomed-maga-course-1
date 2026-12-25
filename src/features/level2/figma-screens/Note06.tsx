// Layout adapted from the supplied Figma frame. The fixed canvas preserves scientific diagram geometry.
import { FrameButton, type FigmaPageProps } from "./frameShared";
import img1 from "../figma-assets/596e06896e28ee8f.svg";
import imgActive from "../figma-assets/aca7d33e231311e2.svg";
import imgUnfoldedExtendedPolypeptide from "../figma-assets/e5ceab032c3757cb.svg";
import imgFoldedGlycosylatedGlobularProtein from "../figma-assets/8ca81585d162a51d.svg";
import imgMisfoldedIrregularProtein from "../figma-assets/78a628268f8c7610.svg";
export default function Note06({ activate, primary, progress }: FigmaPageProps) {
  return (
    <div className="f0" data-node-id="1:790" data-name="01.06 / Конспект · Как белок приобретает структуру?">
      <p className="f115" data-node-id="1:791">
        01 / ОБУЧЕНИЕ · КОНСПЕКТ 06 / 16
      </p>
      <p className="f116" data-node-id="1:792">
        Как белок приобретает структуру?
      </p>
      <p className="f117" data-node-id="1:793">
        Пространственная структура необходима для работы многих белков.
      </p>
      <a className="f96" data-node-id="1:794" data-name="Назад" href="/level2/notes/05" onClick={(event) => { event.preventDefault(); activate("/level2/notes/05"); }}>
        <p className="f131" data-node-id="1:795">
          ← Назад
        </p>
      </a>
      <FrameButton className="f97"  onClick={primary} />
      <div className="f1" data-node-id="1:797" data-name="Шапка / 0 из 4">
        <a className="f64" data-node-id="1:798" href="/level2" onClick={(event) => { event.preventDefault(); activate("/level2"); }}>
          <p className="f5" role="link" tabIndex={0} onClick={() => activate("/level2")} onKeyDown={(event) => { if (event.key === "Enter") activate("/level2"); }}>CELL LAB</p>
        </a>
        <p className="f3" data-node-id="1:799">
          Почта клетки
        </p>
        <a className="f4" data-node-id="1:800" href="/atlas" onClick={(event) => { event.preventDefault(); activate("/atlas"); }}>
          <p className="f5">Атлас клетки</p>
        </a>
        <a className="f6" data-node-id="1:801" href="/level2/progress" onClick={(event) => { event.preventDefault(); activate("/level2/progress"); }}>
          <p className="f5">Мой прогресс</p>
        </a>
        <div className="f7" data-node-id="1:802" data-name="Прогресс 1">
          <img alt="" className="f8" src={progress > 0 ? imgActive : img1} />
        </div>
        <div className="f9" data-node-id="1:803" data-name="Прогресс 2">
          <img alt="" className="f8" src={progress > 1 ? imgActive : img1} />
        </div>
        <div className="f10" data-node-id="1:804" data-name="Прогресс 3">
          <img alt="" className="f8" src={progress > 2 ? imgActive : img1} />
        </div>
        <div className="f11" data-node-id="1:805" data-name="Прогресс 4">
          <img alt="" className="f8" src={progress > 3 ? imgActive : img1} />
        </div>
        <a className="f12" data-node-id="1:806" href="/level2/path" onClick={(event) => { event.preventDefault(); activate("/level2/path"); }}>
          <p className="f5">Путь белка</p>
        </a>
      </div>
      <div className="f194" data-node-id="1:807" data-name="Полипептид">
        <div className="f195" data-node-id="1:808" data-name="SVG / Полипептидная цепь">
          <div className="f196" data-node-id="I1:808;1:3741" data-name="unfolded-extended-polypeptide">
            <div className="f197">
              <img alt="" className="f40" src={imgUnfoldedExtendedPolypeptide} />
            </div>
          </div>
        </div>
        <p className="f198" data-node-id="1:809">
          Полипептид
        </p>
        <p className="f199" data-node-id="1:810">
          Цепь аминокислот
        </p>
      </div>
      <div className="f200" data-node-id="1:811" data-name="Сворачивание">
        <div className="f195" data-node-id="1:812" data-name="SVG / Свёрнутый гликопротеин">
          <div className="f201" data-node-id="I1:812;1:3746" data-name="folded-glycosylated-globular-protein">
            <div className="f202">
              <img alt="" className="f40" src={imgFoldedGlycosylatedGlobularProtein} />
            </div>
          </div>
        </div>
        <p className="f198" data-node-id="1:813">
          Сворачивание
        </p>
        <p className="f199" data-node-id="1:814">
          Пространственная структура
        </p>
      </div>
      <div className="f203" data-node-id="1:815" data-name="Контроль качества">
        <div className="f195" data-node-id="1:816" data-name="SVG / Неправильно свёрнутый белок">
          <div className="f204" data-node-id="I1:816;1:3754" data-name="misfolded-irregular-protein">
            <div className="f205">
              <img alt="" className="f40" src={imgMisfoldedIrregularProtein} />
            </div>
          </div>
        </div>
        <p className="f198" data-node-id="1:817">
          Контроль качества
        </p>
        <p className="f199" data-node-id="1:818">
          Неверная структура задерживается
        </p>
      </div>
      <div className="f206" data-node-id="1:819" data-name="Шапероны">
        <p className="f207" data-node-id="1:820">
          Шапероны
        </p>
        <p className="f208" data-node-id="1:821">
          Помогают сворачиванию. Неправильно свёрнутые белки могут задерживаться в ЭПР или направляться на разрушение.
        </p>
      </div>
      <div className="f209" data-node-id="1:822" data-name="Модификация">
        <p className="f210" data-node-id="1:823">
          Модификация
        </p>
        <p className="f211" data-node-id="1:824">
          В ЭПР могут образовываться дисульфидные связи, к некоторым белкам присоединяются углеводы. Процессы могут идти параллельно.
        </p>
      </div>
    </div>
  );
}
