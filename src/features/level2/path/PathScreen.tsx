import { completedCount } from '../level2Progress';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../../components/ui/Button/Button';
import { LEVEL2_LINKS } from '../level2Header';
import { pathProcesses } from './pathData';
import styles from './PathScreen.module.scss';

/** Карточка процесса в схеме: иллюстрация, номер и название, подпись состояния. */
function ProcessCard({
  index,
  selected,
  onSelect,
}: {
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const process = pathProcesses[index];
  return (
    <button
      type="button"
      className={[styles.card, selected ? styles.cardSelected : ''].filter(Boolean).join(' ')}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <img src={process.image} alt="" />
      <span className={styles.cardTitle}>
        {process.id} · {process.title}
      </span>
      <span className={styles.cardHint}>{selected ? 'Выбранный процесс' : 'Подробнее →'}</span>
    </button>
  );
}

/** Экран «02 / Путь белка»: интерактивная схема секреторного пути из шести
 *  процессов; карточка справа показывает описание выбранного процесса. */
export function PathScreen() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(0);

  const current = pathProcesses[selected];

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      totalStages={4}
      activeStages={completedCount()}
      align="left"
      eyebrow="02 / Путь белка"
      title="Секреторный путь: наглядный образец"
      subtitle="Выбери процесс, чтобы узнать, что происходит с белком."
      footerNav
      backLabel="Назад"
      nextLabel="К заданию"
      onBack={() => navigate('/level2/overview')}
      onNext={() => navigate('/level2/match')}
    >
      <div className={styles.grid}>
        <div className={styles.flow}>
          <div className={styles.flowRow}>
            <ProcessCard index={0} selected={selected === 0} onSelect={() => setSelected(0)} />
            <span className={styles.arrow}>→</span>
            <ProcessCard index={1} selected={selected === 1} onSelect={() => setSelected(1)} />
            <span className={styles.arrow}>→</span>
            <ProcessCard index={2} selected={selected === 2} onSelect={() => setSelected(2)} />
          </div>

          <div className={styles.flowDown}>
            <span className={styles.arrow}>↓</span>
          </div>

          <div className={styles.flowRow}>
            <ProcessCard index={5} selected={selected === 5} onSelect={() => setSelected(5)} />
            <span className={styles.arrow}>←</span>
            <ProcessCard index={4} selected={selected === 4} onSelect={() => setSelected(4)} />
            <span className={styles.arrow}>←</span>
            <ProcessCard index={3} selected={selected === 3} onSelect={() => setSelected(3)} />
          </div>
        </div>

        <aside className={styles.detail}>
          <h2 className={styles.detailTitle}>
            {current.id}&nbsp;&nbsp;{current.title}
          </h2>
          <img className={styles.detailImage} src={current.image} alt="" />
          <p className={styles.detailText}>{current.description}</p>
          <Button variant="outline" className={styles.detailButton} onClick={() => navigate(current.noteTo)}>
            Открыть мини-конспект
          </Button>
        </aside>
      </div>
    </ScreenLayout>
  );
}
