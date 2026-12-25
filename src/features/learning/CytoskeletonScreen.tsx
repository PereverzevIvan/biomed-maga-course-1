import type { CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import cytoSchemaUrl from '../../components/illustrations/CytoskeletonSchema/cyto-schema.svg';
import { NotesTabs } from './NotesTabs';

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

/** Экран «02c / Цитоскелет» уровня 1: панель нитей из макета + карточки справа. */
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
        <img
          src={cytoSchemaUrl}
          alt="Белковые нити и трубочки цитоскелета"
          style={{ width: '100%', height: 'auto' }}
        />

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
