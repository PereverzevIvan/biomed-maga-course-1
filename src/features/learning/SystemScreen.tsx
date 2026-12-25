import type { CSSProperties } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { useProgress } from '../progress/progressStore';
import cellUrl from '../../components/illustrations/CellDiagram/cell.svg';

// Путь секретируемого белка (макет 02h): четыре шага от синтеза до доставки.
const STEPS: [string, string, string][] = [
  ['01', 'Синтез', 'Рибосомы на шероховатом ЭПР синтезируют белок.'],
  ['02', 'Обработка', 'В просвете ЭПР белок сворачивается и может модифицироваться.'],
  ['03', 'Сортировка', 'Пузырьки доставляют белок к цис-полюсу аппарата Гольджи.'],
  [
    '04',
    'Доставка',
    'От транс-полюса пузырьки идут к месту назначения. При секреции они сливаются с плазматической мембраной.',
  ],
];

const gridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  gap: 24,
  alignItems: 'stretch',
};

const figureStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  padding: 16,
  border: '1px solid rgba(12, 67, 84, 0.18)',
  borderRadius: 16,
  background: '#fff',
};

const stepStyle: CSSProperties = {
  padding: 16,
  border: '1px solid rgba(12, 67, 84, 0.12)',
  borderRadius: 12,
  background: '#fbf7ed',
};

/** Экран «02h / Клетка как целая система» уровня 1: итог — путь белка. */
export function SystemScreen() {
  const navigate = useNavigate();
  const { completeStage } = useProgress();

  // Этап 1 считается пройденным, когда пользователь побывал на последнем
  // экране конспекта («Итог»).
  useEffect(() => {
    completeStage(1);
  }, [completeStage]);

  return (
    <ScreenLayout
      headerTitle="Обобщённая животная клетка"
      align="left"
      eyebrow="Конспект / 05 · Итог"
      title="Клетка как целая система"
      subtitle="Проследите путь секретируемого белка: каждая структура выполняет свою часть работы."
      activeStages={1}
      footerNav
      backLabel="К списку структур"
      nextLabel="Открыть атлас"
      onBack={() => navigate('/learning/molecular')}
      onNext={() => navigate('/atlas')}
    >
      <div style={gridStyle}>
        <figure style={figureStyle}>
          <img src={cellUrl} alt="Животная клетка" style={{ width: '100%', maxWidth: 380, height: 'auto' }} />
          <figcaption style={{ fontSize: 13, color: '#52717a' }}>
            Мембраны и органеллы работают согласованно
          </figcaption>
        </figure>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {STEPS.map(([num, title, text], i) => (
            <div
              key={num}
              style={i === STEPS.length - 1 ? { ...stepStyle, background: '#d5efeb' } : stepStyle}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: '#159cb0' }}>{num}</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#0c4354', margin: '2px 0' }}>{title}</div>
              <div style={{ fontSize: 13, color: '#52717a' }}>{text}</div>
            </div>
          ))}
        </div>
      </div>
    </ScreenLayout>
  );
}
