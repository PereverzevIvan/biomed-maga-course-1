import type { CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import cytoCellUrl from '../../components/illustrations/CytoskeletonSchema/cyto-cell.svg';
import cytoActinUrl from '../../components/illustrations/CytoskeletonSchema/cyto-actin.svg';
import cytoIntermediateUrl from '../../components/illustrations/CytoskeletonSchema/cyto-intermediate.svg';
import cytoMicrotubuleUrl from '../../components/illustrations/CytoskeletonSchema/cyto-microtubule.svg';
import { NotesTabs } from './NotesTabs';
import styles from './CytoskeletonScreen.module.scss';

// Легенда компонентов цитоскелета: название, размер и увеличенное изображение.
const cytoComponents = [
  {
    title: 'Актиновые микрофиламенты',
    size: '≈6–7 нм · движение, изменение формы',
    img: cytoActinUrl,
  },
  {
    title: 'Промежуточные филаменты',
    size: '≈10 нм · механическая прочность',
    img: cytoIntermediateUrl,
  },
  {
    title: 'Микротрубочки',
    size: '≈24–25 нм · транспорт и деление',
    img: cytoMicrotubuleUrl,
  },
];

const grid: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
  gap: 24,
  alignItems: 'start',
};

const card: CSSProperties = {
  padding: 20,
  border: '1px solid rgba(12, 67, 84, 0.12)',
  borderRadius: 16,
  background: '#fff',
};

const cardTitle: CSSProperties = { margin: '0 0 10px', fontSize: 18, color: '#0c4354' };

/** Экран «02c / Цитоскелет» уровня 1: карточка схемы с легендой компонентов
 *  (макет 02c) + карточки «Строение и функции» и «Где находится» справа. */
export function CytoskeletonScreen() {
  const navigate = useNavigate();

  return (
    <ScreenLayout
      headerTitle="Обобщённая животная клетка"
      align="left"
      eyebrow="Конспект / Структуры клетки"
      title="Цитоскелет"
      subtitle="Цитоскелет — система белковых нитей и трубочек, поддерживающая форму клетки и участвующая во внутриклеточном транспорте."
      activeStages={1}
      footerNav
      backLabel="К списку структур"
      nextLabel="Транспортные пузырьки"
      onBack={() => navigate('/learning/structure/11')}
      onNext={() => navigate('/learning/structure/13')}
    >
      <NotesTabs />

      <div style={grid}>
        <section className={styles.schemaCard}>
          <div className={styles.schemaRow}>
            <div>
              <img
                className={styles.schemaImg}
                src={cytoCellUrl}
                alt="Клетка с цитоскелетом: белковые нити и трубочки"
              />
              <p className={styles.schemaCaption}>
                Размер и расположение органелл не соблюдены в масштабе.
              </p>
            </div>

            <div className={styles.legend}>
              {cytoComponents.map((component) => (
                <div key={component.title}>
                  <h3 className={styles.legendTitle}>{component.title}</h3>
                  <p className={styles.legendSize}>{component.size}</p>
                  <img className={styles.legendImg} src={component.img} alt={component.title} />
                </div>
              ))}
            </div>
          </div>

          <p className={styles.banner}>
            Поддерживает форму клетки и образует пути для движения грузов внутри неё.
          </p>
        </section>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section style={card}>
            <h2 style={cardTitle}>Строение и функции</h2>
            <p style={{ margin: 0, fontSize: 13, color: '#52717a' }}>
              Активные микрофиламенты — тонкие нити, которые участвуют в движении и изменении формы
              клетки. Промежуточные филаменты придают механическую прочность. Полые микротрубочки из
              тубулина направляют транспорт и участвуют в делении.
            </p>
          </section>

          <section style={card}>
            <h2 style={cardTitle}>Где находится</h2>
            <p style={{ margin: 0, fontSize: 13, color: '#52717a' }}>
              Активная сеть особенно заметна под мембраной, промежуточные филаменты укрепляют
              цитоплазму, а многие микротрубочки растут из области центросомы.
            </p>
          </section>
        </div>
      </div>
    </ScreenLayout>
  );
}
