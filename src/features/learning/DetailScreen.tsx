import { useNavigate, useParams } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { ErSchema } from '../../components/illustrations/ErSchema/ErSchema';
import { MitochondriaSchema } from '../../components/illustrations/MitochondriaSchema/MitochondriaSchema';
import { CytoskeletonSchema } from '../../components/illustrations/CytoskeletonSchema/CytoskeletonSchema';
import { detailPages, type DetailPage, type FractionScale } from '../../data/details';
import { useProgress } from '../progress/progressStore';
import { FormatToggle } from './FormatToggle';
import { NotesTabs } from './NotesTabs';
import styles from './DetailScreen.module.scss';

/** Шкала массовой доли: трек, выделенный диапазон и засечки границ. */
function ScaleBar({ scale }: { scale: FractionScale }) {
  const left = (scale.from / scale.max) * 100;
  const width = ((scale.to - scale.from) / scale.max) * 100;

  return (
    <div className={styles.scale}>
      <div className={styles.scaleTrack}>
        <span className={styles.scaleRange} style={{ left: `${left}%`, width: `${width}%` }} />
        <span className={styles.scaleTick} style={{ left: `${left}%` }} />
        <span className={styles.scaleTick} style={{ left: `${left + width}%` }} />
      </div>
      <div className={styles.scaleTicks}>
        {scale.ticks.map((tick) => (
          <span key={tick}>{tick}</span>
        ))}
      </div>
    </div>
  );
}

/** Схемы «Подробная схема» по ключам из макетов. */
const DIAGRAMS = {
  er: ErSchema,
  mitochondria: MitochondriaSchema,
  cytoskeleton: CytoskeletonSchema,
} as const;

/** Страница-подробность конспекта (02a–02e).
 *  С макетом «схемой»: переключатель формата, карточка схемы и карточки справа. */
export function DetailScreen({ page }: { page: DetailPage }) {
  const navigate = useNavigate();
  const { completeStage } = useProgress();
  const Diagram = page.diagram ? DIAGRAMS[page.diagram] : null;

  return (
    <ScreenLayout
      eyebrow={page.eyebrow}
      title={page.title}
      subtitle={page.subtitle}
      activeStages={1}
      stepLabel={page.stepLabel}
      backLabel={page.backLabel}
      nextLabel={page.nextLabel}
      onBack={() => navigate(page.backTo, page.backView ? { state: { view: page.backView } } : undefined)}
      onNext={
        page.nextTo
          ? () => {
              if (page.nextCompleteStage) completeStage(page.nextCompleteStage);
              navigate(page.nextTo as string);
            }
          : undefined
      }
    >
      <>
        <NotesTabs />

        {page.elements ? (
          <>
            {page.treeLabel && (
            <div className={styles.tree}>
              <span className={styles.treeLabel}>{page.treeLabel}</span>
              <svg className={styles.treeLines} viewBox="0 0 760 34" aria-hidden="true">
                <path d="M380 0 V10 M140 10 H620 M140 10 V34 M380 10 V34 M620 10 V34" />
              </svg>
            </div>
          )}

          <div className={styles.elementsGrid}>
            {page.elements.map((group) => (
              <section key={group.title} className={styles.groupCard}>
                <header className={styles.groupHeader}>
                  <h2 className={styles.groupTitle}>{group.title}</h2>
                  <span className={styles.groupShare}>{group.share}</span>
                </header>

                {group.blocks.map((block, blockIndex) => (
                  <div key={blockIndex} className={styles.block}>
                    {block.label && <h3 className={styles.blockLabel}>{block.label}</h3>}
                    {block.chips && (
                      <div
                        className={styles.chips}
                        style={{ gridTemplateColumns: `repeat(${block.columns ?? 4}, 1fr)` }}
                      >
                        {block.chips.map((chip) => (
                          <span key={chip.symbol} className={styles.chip}>
                            <span className={styles.chipSymbol}>{chip.symbol}</span>
                            <span className={styles.chipName}>{chip.name}</span>
                          </span>
                        ))}
                      </div>
                    )}
                    {block.lines?.map((line) => (
                      <p key={line} className={styles.blockLine}>
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
              </section>
            ))}
          </div>

          {page.footnotes && (
            <div className={styles.footnotes}>
              {page.footnotes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          )}
        </>
      ) : page.molecular ? (
        <>
          <div className={styles.molecularGrid}>
            <section className={styles.groupCard}>
              <h2 className={styles.groupTitle}>{page.molecular.inorganic.title}</h2>

              <h3 className={styles.blockLabel}>{page.molecular.inorganic.water.title}</h3>
              <div className={styles.waterHeader}>
                <span className={styles.waterShare}>{page.molecular.inorganic.water.share}</span>
                <span className={styles.waterNote}>{page.molecular.inorganic.water.note}</span>
              </div>
              <ScaleBar scale={page.molecular.inorganic.water.scale} />
              <p className={styles.blockLine}>{page.molecular.inorganic.water.text}</p>

              <hr className={styles.divider} />

              <h3 className={styles.blockLabel}>{page.molecular.inorganic.salts.title}</h3>
              {page.molecular.inorganic.salts.ionLines.map((line) => (
                <p key={line} className={styles.ions}>
                  {line}
                </p>
              ))}
              <p className={styles.leadIn}>{page.molecular.inorganic.salts.leadIn}</p>
              <div className={styles.textChips}>
                {page.molecular.inorganic.salts.chips.map((chip) => (
                  <span key={chip} className={styles.textChip}>
                    {chip}
                  </span>
                ))}
              </div>
            </section>

            <section className={styles.groupCard}>
              <h2 className={styles.groupTitle}>{page.molecular.organic.title}</h2>
              <p className={styles.organicCaption}>{page.molecular.organic.caption}</p>

              {page.molecular.organic.rows.map((row) => (
                <div key={row.title} className={styles.substanceRow}>
                  <h3 className={styles.substanceTitle}>
                    {row.title}
                    {row.share ? ` · ${row.share}` : ''}
                  </h3>
                  <div className={styles.substanceBody}>
                    {row.scale && <ScaleBar scale={row.scale} />}
                    <p className={styles.blockLine}>{row.text}</p>
                  </div>
                </div>
              ))}
            </section>
          </div>

          {page.footnotes && (
            <div className={styles.footnotes}>
              {page.footnotes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          )}
        </>
      ) : page.diagram ? (
        <>
          <div className={styles.toggleRow}>
            <FormatToggle
              view="notes"
              onChange={(view) => {
                if (view === 'video') navigate('/learning');
              }}
            />
            {page.moreCaption && <span className={styles.moreCaption}>{page.moreCaption}</span>}
          </div>

          <div className={styles.diagramGrid}>
            <div className={styles.diagramCard}>{Diagram && <Diagram />}</div>

            <div className={styles.cardsColumn}>
              {(page.cards ?? []).map((card) => (
                <article key={card.title} className={styles.card}>
                  <h2 className={styles.cardTitle}>{card.title}</h2>
                  <p className={styles.cardText}>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className={styles.cards}>
          {(page.cards ?? []).map((card) => (
            <article key={card.title} className={styles.card}>
              <h2 className={styles.cardTitle}>{card.title}</h2>
              <p className={styles.cardText}>{card.text}</p>
            </article>
          ))}
        </div>
      )}
      </>
    </ScreenLayout>
  );
}

/** Маршрут /learning/:slug с проверкой существования страницы. */
export function DetailRoute() {
  const { slug } = useParams();
  const page = detailPages[slug ?? ''];

  if (!page) return <Navigate to="/learning" replace />;
  return <DetailScreen page={page} />;
}