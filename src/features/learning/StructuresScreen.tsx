import type { CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';

// 13 структур клетки (макет 02g); номера совпадают с атласом.
const STRUCTURES: [string, string, string][] = [
  ['01', 'Плазматическая мембрана', 'Бислой и белки'],
  ['02', 'Цитоплазма', 'Внутренняя среда'],
  ['03', 'Ядро', 'Оболочка, поры и ДНК'],
  ['04', 'Ядрышко', 'Сборка субъединиц'],
  ['05', 'Шероховатый ЭПР', 'Синтез и обработка белков'],
  ['06', 'Рибосомы', 'Сборка белка'],
  ['07', 'Митохондрии', 'Кристы и АТФ'],
  ['08', 'Гладкий ЭПР', 'Липиды и кальций'],
  ['09', 'Центросома', 'Центриоли и микротрубочки'],
  ['10', 'Аппарат Гольджи', 'Обработка и сортировка'],
  ['11', 'Лизосомы', 'Внутриклеточное расщепление'],
  ['12', 'Цитоскелет', 'Три типа филаментов'],
  ['13', 'Транспортные пузырьки', 'Перенос груза'],
];

const gridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 16,
};

const cardStyle: CSSProperties = {
  position: 'relative',
  padding: 16,
  border: '1px solid rgba(12, 67, 84, 0.18)',
  borderRadius: 12,
  background: '#fff',
  textAlign: 'left',
  cursor: 'pointer',
  font: 'inherit',
};

/** Экран «02g / 13 структур клетки» уровня 1: сетка карточек-ссылок на атлас. */
export function StructuresScreen() {
  const navigate = useNavigate();

  return (
    <ScreenLayout
      headerTitle="Обобщённая животная клетка"
      align="left"
      eyebrow="Конспект / 04 · Органеллы и структуры"
      title="13 структур клетки"
      subtitle="Откройте любой материал. Номера совпадают с обозначениями в атласе."
      activeStages={1}
      footerNav
      backLabel="К конспекту"
      nextLabel="К итоговой схеме"
      onBack={() => navigate('/learning')}
      onNext={() => navigate('/learning/system')}
    >
      <div style={gridStyle}>
        {STRUCTURES.map(([id, name, hint]) => (
          <button key={id} type="button" style={cardStyle} onClick={() => navigate(`/learning/structure/${id}`)}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#159cb0' }}>{id}</span>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#0c4354', margin: '4px 0' }}>{name}</div>
            <div style={{ fontSize: 12, color: '#52717a' }}>{hint}</div>
            <span style={{ position: 'absolute', top: 12, right: 12, color: '#159cb0' }}>↗</span>
          </button>
        ))}
      </div>
    </ScreenLayout>
  );
}
