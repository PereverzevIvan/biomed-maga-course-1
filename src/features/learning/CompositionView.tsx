import styles from './CompositionView.module.scss';

export type CompositionKind = 'atomic' | 'molecular';

interface Row {
  color: string;
  label: string;
  value: string;
  sub?: string;
}

interface CompositionData {
  pie: { gradient: string; center: string; centerSub: string };
  rows: Row[];
  breakdown?: { title: string; items: { label: string; value: string }[] };
  note: string;
}

// Данные нового вида «Состав клетки» (макеты 02d / 02e уровня 1).
const DATA: Record<CompositionKind, CompositionData> = {
  atomic: {
    pie: {
      gradient: 'conic-gradient(#10576b 0 98%, #f56745 98% 100%)',
      center: '≈98%',
      centerSub: 'Органогены',
    },
    rows: [
      { color: '#10576b', label: 'Органогены', value: '≈98%', sub: 'O, C, H и N' },
      { color: '#f56745', label: 'Другие элементы', value: '≈2%', sub: 'K, Na, Cl, Mg, Zn, Fe, P, S и другие' },
    ],
    breakdown: {
      title: 'Органогены по отдельности',
      items: [
        { label: 'O · Кислород', value: '65-75%' },
        { label: 'C · Углерод', value: '15-18%' },
        { label: 'H · Водород', value: '8-10%' },
        { label: 'N · Азот', value: '1.5-3%' },
      ],
    },
    note: 'В источник для отдельных элементов даны диапазоны, поэтому на круговой диаграмме показаны только суммарные доли групп.',
  },
  molecular: {
    pie: {
      gradient:
        'conic-gradient(#10576b 0 69%, #8b5fbf 69% 90%, #4a8b5c 90% 96%, #e8a33d 96% 98%, #d46a8a 98% 99%, #5aa7d4 99% 99.8%, #c0392b 99.8% 100%)',
      center: '69%',
      centerSub: 'Вода',
    },
    rows: [
      { color: '#10576b', label: 'Вода', value: '69%' },
      { color: '#8b5fbf', label: 'Белки', value: '21%' },
      { color: '#4a8b5c', label: 'Жиры', value: '6%' },
      { color: '#e8a33d', label: 'Углеводы', value: '2%' },
      { color: '#d46a8a', label: 'РНК', value: '1%' },
      { color: '#5aa7d4', label: 'Малые молекулы', value: '0,8%' },
      { color: '#c0392b', label: 'ДНК', value: '0,2%' },
    ],
    note: 'Доли относятся ко всей клетке. Вода — 69%, остальные компоненты вместе — 31%.',
  },
};

/** Новый вид атомарного / молекулярного состава: круговая диаграмма + состав по массе. */
export function CompositionView({ kind }: { kind: CompositionKind }) {
  const data = DATA[kind];

  return (
    <div className={styles.grid}>
      <section className={styles.card}>
        <h2 className={styles.cardLabel}>Массовая доля в клетке</h2>
        <div className={styles.pieWrap}>
          <div className={styles.pie} style={{ background: data.pie.gradient }}>
            <div className={styles.pieCenter}>
              <span className={styles.pieValue}>{data.pie.center}</span>
              <span className={styles.pieSub}>{data.pie.centerSub}</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>Состав по массе</h2>
        <div className={styles.rows}>
          {data.rows.map((row) => (
            <div key={row.label} className={styles.row}>
              <span className={styles.dot} style={{ background: row.color }} />
              <span className={styles.rowLabel}>
                {row.label}
                {row.sub && <span className={styles.rowSub}>{row.sub}</span>}
              </span>
              <span className={styles.rowValue}>{row.value}</span>
            </div>
          ))}
        </div>

        {data.breakdown && (
          <>
            <h3 className={styles.breakdownTitle}>{data.breakdown.title}</h3>
            <div className={styles.breakdownGrid}>
              {data.breakdown.items.map((item) => (
                <div key={item.label} className={styles.breakdownItem}>
                  <span>{item.label}</span>
                  <span className={styles.breakdownValue}>{item.value}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <p className={styles.note}>{data.note}</p>
      </section>
    </div>
  );
}
