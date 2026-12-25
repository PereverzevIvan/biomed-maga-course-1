import type { CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { ErSchema } from '../../components/illustrations/ErSchema/ErSchema';
import { NotesTabs } from './NotesTabs';

const grid: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
  gap: 24,
  alignItems: 'stretch',
};

const card: CSSProperties = {
  padding: 20,
  border: '1px solid rgba(12, 67, 84, 0.12)',
  borderRadius: 16,
  background: '#fff',
};

const cardTitle: CSSProperties = { margin: '0 0 10px', fontSize: 18, color: '#0c4354' };

/** Экран «02a / Шероховатый ЭПР» уровня 1 (новый вид): схема + связи структур. */
export function ErScreen() {
  const navigate = useNavigate();

  return (
    <ScreenLayout
      headerTitle="Обобщённая животная клетка"
      align="left"
      eyebrow="Конспект / Структуры клетки"
      title="Шероховатый ЭПР"
      subtitle="Уплощённые цистерны с рибосомами на цитоплазматической поверхности."
      activeStages={1}
      footerNav
      backLabel="К списку структур"
      nextLabel="Рибосомы"
      onBack={() => navigate('/learning/structure/4')}
      onNext={() => navigate('/learning/structure/6')}
    >
      <NotesTabs />

      <div style={grid}>
        <section style={card}>
          <ErSchema />
        </section>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section style={card}>
            <h2 style={cardTitle}>Строение и функции</h2>
            <p style={{ margin: 0, fontSize: 13, color: '#52717a' }}>
              Уплощённые цистерны несут рибосомы на стороне, обращённой в цитоплазму. Синтезируемые
              и многие мембранные белки начинают сворачиваться и обрабатываться в ЭПР.
            </p>
          </section>

          <section style={card}>
            <h2 style={cardTitle}>Связи с другими структурами</h2>
            <p style={{ margin: 0, fontSize: 13, color: '#52717a' }}>
              Шероховатый ЭПР продолжает наружную мембрану ядра и переходит в гладкий ЭПР.
              Некоторые белки отправляются из ЭПР в аппарат Гольджи в транспортных пузырьках.
            </p>
          </section>
        </div>
      </div>
    </ScreenLayout>
  );
}
