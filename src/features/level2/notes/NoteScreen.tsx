import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ScreenLayout } from '../../../components/layout/ScreenLayout/ScreenLayout';
import { LEVEL2_LINKS } from '../level2Header';
import { NotesPartsNav } from './NotesPartsNav';
import { completeStage, completedCount } from '../level2Progress';
import {
  findNote,
  noteScreens,
  type NoteBlock,
  type NoteCard,
  type NoteFigure,
  type NoteRows,
} from './notesData';
import styles from './NoteScreen.module.scss';

/** Нумерованные строки-«пилюли» внутри карточки. */
function Rows({ rows, note, dark }: { rows: NoteRows['rows']; note?: string; dark?: boolean }) {
  return (
    <>
      <div className={styles.rows}>
        {rows.map((row) => (
          <div
            key={row.num}
            className={[
              styles.row,
              dark ? styles.rowDark : '',
              row.highlight ? styles.rowHighlight : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span className={styles.rowNum}>{row.num}</span>
            <span className={styles.rowText}>{row.text}</span>
          </div>
        ))}
      </div>
      {note && <p className={styles.rowsNote}>{note}</p>}
    </>
  );
}

/** Карточка: номер/значение, картинка, заголовок, текст, строки, подпись. */
function Card({ card }: { card: NoteCard }) {
  const dark = card.tone === 'dark';
  return (
    <div
      className={[styles.card, dark ? styles.cardDark : '', card.tone === 'teal' ? styles.cardTeal : '']
        .filter(Boolean)
        .join(' ')}
    >
      {card.num && <div className={styles.cardNum}>{card.num}</div>}
      {card.value && <div className={styles.cardValue}>{card.value}</div>}
      {card.image && <img className={styles.cardImage} src={card.image} alt={card.imageAlt ?? ''} />}
      <h3 className={styles.cardTitle}>{card.title}</h3>
      {card.text && <p className={styles.cardText}>{card.text}</p>}
      {card.example && <p className={styles.cardExample}>{card.example}</p>}
      {card.rows && <Rows rows={card.rows} note={card.note} dark={dark} />}
      {card.tag && <div className={styles.cardTag}>{card.tag}</div>}
    </div>
  );
}

/** Карточка-иллюстрация с подписями. */
function Figure({ figure }: { figure: NoteFigure }) {
  return (
    <div className={[styles.figure, figure.tone === 'light' ? styles.figureLight : ''].filter(Boolean).join(' ')}>
      {figure.heading && <h3 className={styles.figureHeading}>{figure.heading}</h3>}
      <img className={styles.figureImg} src={figure.image} alt={figure.imageAlt} />
      {figure.caption && <p className={styles.figureCaption}>{figure.caption}</p>}
      {figure.text && <p className={styles.figureText}>{figure.text}</p>}
      {figure.note && <p className={styles.figureNote}>{figure.note}</p>}
      {figure.chips && (
        <div className={styles.chips}>
          {figure.chips.map((chip) => (
            <span key={chip} className={styles.chip}>
              {chip}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Блок макета: баннер, «иллюстрация + колонка», сетка карточек или широкая карточка. */
function BlockView({ block }: { block: NoteBlock }) {
  switch (block.kind) {
    case 'banner':
      return (
        <section className={styles.banner}>
          <h2 className={styles.bannerTitle}>{block.title}</h2>
          <p className={styles.bannerText}>{block.text}</p>
        </section>
      );

    case 'side':
      return (
        <section className={styles.side}>
          <Figure figure={block.figure} />
          <div className={styles.sideCol}>
            {block.side.map((card, i) => (
              <Card key={i} card={card} />
            ))}
          </div>
        </section>
      );

    case 'cards':
      return (
        <section className={[styles.cards, styles[`cards${block.cols}`]].join(' ')}>
          {block.cards.map((card, i) => (
            <Card key={i} card={card} />
          ))}
        </section>
      );

    case 'wide':
      return (
        <section className={styles.wide}>
          <Figure figure={block.figure} />
          <div>
            {block.rows.title && <h3 className={styles.wideTitle}>{block.rows.title}</h3>}
            <Rows rows={block.rows.rows} />
            {block.rows.note && <p className={styles.wideNote}>{block.rows.note}</p>}
          </div>
        </section>
      );
  }
}

/** Экран мини-конспекта уровня 02: /level2/notes/:id («01»…«16»). */
export function NoteScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = findNote(id);

  if (!note) return <Navigate to="/level2" replace />;

  const index = noteScreens.findIndex((item) => item.id === note.id);
  const prev = index > 0 ? noteScreens[index - 1] : undefined;
  const next = index < noteScreens.length - 1 ? noteScreens[index + 1] : undefined;

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      align="left"
      totalStages={4}
      activeStages={completedCount()}
      footerNav
      eyebrow={`01 / Обучение · Конспект ${note.id} / 16`}
      title={note.title}
      subtitle={note.subtitle}
      backLabel="Назад"
      nextLabel={note.nextLabel ?? 'Продолжить'}
      onBack={prev ? () => navigate(`/level2/notes/${prev.id}`) : () => navigate('/level2/notes')}
      onNext={
        next
          ? () => navigate(`/level2/notes/${next.id}`)
          : () => {
              completeStage(1);
              navigate('/level2/path');
            }
      }
    >
      <NotesPartsNav currentId={note.id} />

      <div className={styles.blocks}>
        {note.blocks.map((block, i) => (
          <BlockView key={i} block={block} />
        ))}
      </div>
    </ScreenLayout>
  );
}