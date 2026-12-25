import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { atlasStructures } from '../../data/atlas';
import { structureDetails } from './structureDetails';
import { NotesTabs } from './NotesTabs';

// Единая линия структур клетки: 01 → 13 (порядок атласа).
const ORDER = atlasStructures.map((structure) => String(structure.id));

const pad = (id: number) => String(id).padStart(2, '0');

/** Экран одной структуры в единой цепочке «Структуры клетки 01→13».
 *  Пока базовый (название + функция); bogатые макеты — для ЭПР, Митохондрий,
 *  Цитоскелета (отдельные экраны). */
export function StructureScreen() {
  const { id } = useParams();
  const navigate = useNavigate();

  const structure = atlasStructures.find((item) => String(item.id) === id);
  if (!structure) return <Navigate to="/learning/structures" replace />;

  const detail = structureDetails[String(structure.id)];
  const pos = ORDER.indexOf(String(structure.id));
  const prev = pos > 0 ? ORDER[pos - 1] : undefined;
  const next = pos < ORDER.length - 1 ? ORDER[pos + 1] : undefined;

  return (
    <ScreenLayout
      headerTitle="Обобщённая животная клетка"
      align="left"
      eyebrow={`Конспект / Структуры клетки · ${pad(structure.id)} из 13`}
      title={structure.name}
      subtitle={detail ? detail.subtitle : structure.func}
      activeStages={1}
      footerNav
      backLabel="Назад"
      nextLabel={next ? 'Далее' : 'К атомарному составу'}
      onBack={() => navigate(prev ? `/learning/structure/${prev}` : '/learning/levels')}
      onNext={() => navigate(next ? `/learning/structure/${next}` : '/learning/atomic')}
    >
      <NotesTabs />

      {detail ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
            gap: 24,
            alignItems: 'start',
          }}
        >
          <img src={detail.panelImage} alt={structure.name} style={{ width: '100%', height: 'auto' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {detail.cards.map((card) => (
              <section
                key={card.title}
                style={{
                  padding: 20,
                  border: '1px solid rgba(12, 67, 84, 0.12)',
                  borderRadius: 16,
                  background: '#fff',
                }}
              >
                <h2 style={{ margin: '0 0 10px', fontSize: 18, color: '#0c4354' }}>{card.title}</h2>
                <p style={{ margin: 0, fontSize: 13, color: '#52717a' }}>{card.text}</p>
              </section>
            ))}
          </div>
        </div>
      ) : (
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: '#52717a' }}>{structure.func}</p>
      )}
    </ScreenLayout>
  );
}
