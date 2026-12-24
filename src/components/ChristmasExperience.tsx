"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, Check, ChevronRight, Gift, Heart, House,
  Lightbulb, Mail, Menu, Music2, Play, RotateCcw, Save,
  Sparkles, Star, TreePine, Trophy, X, Gamepad2, ExternalLink,
  Snowflake, CandyCane
} from "lucide-react";
import { useState } from "react";
import { personalContent as content } from "@/content/christmas";

type Section = "welcome" | "village" | "letters" | "gifts" | "tree" | "games" | "music" | "final";

const STORAGE_KEY = "little-christmas-v1";

function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initial;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved)[key] ?? initial;
    } catch {}
    return initial;
  });
  const update = (next: T | ((current: T) => T)) => {
    setValue((current) => {
      const resolved = typeof next === "function" ? (next as (value: T) => T)(current) : next;
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...saved, [key]: resolved }));
      } catch {}
      return resolved;
    });
  };
  return [value, update] as const;
}

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 22 }).map((_, i) => (
        <span key={i} style={{ "--i": i } as React.CSSProperties} />
      ))}
    </div>
  );
}

function BrandMark() {
  return (
    <div className="brand-mark" aria-label="A Little Christmas For You">
      <TreePine size={18} strokeWidth={1.8} />
      <span>A Little Christmas</span>
    </div>
  );
}

export default function ChristmasExperience() {
  const [section, setSection] = useState<Section>("welcome");
  const [menuOpen, setMenuOpen] = useState(false);
  const [visited, setVisited] = useStoredState<string[]>("visited", []);

  const navigate = (next: Section) => {
    setSection(next);
    setMenuOpen(false);
    setVisited((current) => current.includes(next) ? current : [...current, next]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems: { id: Section; label: string; icon: typeof House }[] = [
    { id: "village", label: "Village", icon: House },
    { id: "letters", label: "Letters", icon: Mail },
    { id: "gifts", label: "Gifts", icon: Gift },
    { id: "tree", label: "Tree", icon: TreePine },
    { id: "games", label: "Games", icon: Gamepad2 },
    { id: "music", label: "Music", icon: Music2 },
  ];

  return (
    <main className="experience">
      {section !== "welcome" && (
        <>
          <header className="topbar">
            <button className="brand-button" onClick={() => navigate("village")}><BrandMark /></button>
            <nav className="desktop-nav" aria-label="Main navigation">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button key={id} className={section === id ? "active" : ""} onClick={() => navigate(id)}>
                  <Icon size={17} /> {label}
                </button>
              ))}
            </nav>
            <button className="menu-button" aria-label="Open navigation" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </header>
          <AnimatePresence>
            {menuOpen && (
              <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                {navItems.map(({ id, label, icon: Icon }) => (
                  <button key={id} onClick={() => navigate(id)}><Icon size={18} /> {label}</button>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </>
      )}

      <AnimatePresence mode="wait">
        <motion.div key={section} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          {section === "welcome" && <Welcome onEnter={() => navigate("village")} />}
          {section === "village" && <Village visited={visited} onNavigate={navigate} />}
          {section === "letters" && <LetterCorner onBack={() => navigate("village")} />}
          {section === "gifts" && <GiftWorkshop onBack={() => navigate("village")} />}
          {section === "tree" && <ChristmasTree onBack={() => navigate("village")} />}
          {section === "games" && <Games onBack={() => navigate("village")} />}
          {section === "music" && <MusicRoom onBack={() => navigate("village")} />}
          {section === "final" && <FinalSurprise onBack={() => navigate("village")} />}
        </motion.div>
      </AnimatePresence>
      {section !== "welcome" && (
        <footer className="site-footer">
          <button className="footer-brand" onClick={() => navigate("village")}>
            <TreePine size={16} />
            <span>A Little Christmas For You</span>
          </button>
          <p>Made with <Heart size={13} fill="currentColor" /> for you</p>
          <button className="footer-link" onClick={() => navigate("final")}>
            One last surprise <ChevronRight size={14} />
          </button>
        </footer>
      )}
    </main>
  );
}

function Welcome({ onEnter }: { onEnter: () => void }) {
  return (
    <section className="welcome">
      <Snowfall />
      <div className="welcome-lights" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => <span key={i} />)}
      </div>
      <motion.div className="welcome-card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
        <div className="welcome-icon"><TreePine size={28} /></div>
        <p className="eyebrow">A Christmas surprise</p>
        <h1>{content.name}</h1>
        <div className="welcome-copy">
          <p className="greeting">{content.welcome.greeting}</p>
          <p>{content.welcome.paragraph}</p>
          <p>{content.welcome.distance}</p>
          <p className="ready">Ready to explore?</p>
        </div>
        <button className="primary-button" onClick={onEnter}>
          Enter our little Christmas world <ChevronRight size={18} />
        </button>
      </motion.div>
    </section>
  );
}

function Village({ visited, onNavigate }: { visited: string[]; onNavigate: (section: Section) => void }) {
  const destinations = [
    { id: "letters" as const, title: "The Letter Corner", text: "Words kept close to the heart", icon: Mail, color: "rose" },
    { id: "gifts" as const, title: "The Gift Workshop", text: "Six little surprises", icon: Gift, color: "burgundy" },
    { id: "tree" as const, title: "The Christmas Tree", text: "Decorate something beautiful", icon: TreePine, color: "green" },
    { id: "games" as const, title: "The Games Arcade", text: "Play, laugh and make memories", icon: Gamepad2, color: "gold" },
    { id: "music" as const, title: "The Music Room", text: "A playlist for quiet moments", icon: Music2, color: "pink" },
  ];
  const progress = Math.round((visited.filter((v) => v !== "welcome" && v !== "village").length / 6) * 100);
  return (
    <section className="page village-page">
      <Snowfall />
      <div className="page-heading centered">
        <p className="eyebrow">Welcome to our little village</p>
        <h1>Choose a little adventure</h1>
        <p>Everything here was made for you, with love.</p>
      </div>
      <div className="progress-wrap" aria-label={`${progress}% explored`}>
        <span>{progress}% explored</span>
        <div className="progress-track"><motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} /></div>
      </div>
      <div className="village-grid">
        {destinations.map(({ id, title, text, icon: Icon, color }, i) => (
          <motion.button
            key={id}
            className={`destination-card ${color}`}
            onClick={() => onNavigate(id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="destination-icon"><Icon size={32} strokeWidth={1.5} /></div>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
            {visited.includes(id) && <span className="visited"><Check size={12} /></span>}
          </motion.button>
        ))}
        <motion.button
          className="destination-card gold final-card"
          onClick={() => onNavigate("final")}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
        >
          <div className="destination-icon"><Sparkles size={32} strokeWidth={1.5} /></div>
          <div><h2>One last surprise</h2><p>A closing note for you</p></div>
          {visited.includes("final") && <span className="visited"><Check size={12} /></span>}
        </motion.button>
      </div>
    </section>
  );
}

function PageHeader({ eyebrow, title, onBack }: { eyebrow: string; title: string; onBack: () => void }) {
  return (
    <div className="section-header">
      <button className="back-button" onClick={onBack}><ArrowLeft size={17} /> Village</button>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
    </div>
  );
}

function LetterCorner({ onBack }: { onBack: () => void }) {
  const [letterOpen, setLetterOpen] = useState(false);
  const [opened, setOpened] = useStoredState<string[]>("openedLetters", []);
  const [activeLetter, setActiveLetter] = useState<(typeof content.openWhen)[number] | null>(null);

  return (
    <section className="page section-page">
      <PageHeader eyebrow="Words from the heart" title="The Letter Corner" onBack={onBack} />
      <div className="letter-layout">
        <div className="main-letter-stage">
          <AnimatePresence mode="wait">
            {!letterOpen ? (
              <motion.button
                className="envelope"
                onClick={() => { setLetterOpen(true); setOpened((v) => v.includes("main") ? v : [...v, "main"]); }}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0, y: 30 }}
                aria-label="Open the main letter"
              >
                <div className="envelope-flap"><Heart size={22} fill="currentColor" /></div>
                <span>For you</span>
              </motion.button>
            ) : (
              <motion.article className="love-letter" initial={{ opacity: 0, y: 40, rotateX: -8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}>
                <p className="letter-kicker">A little note</p>
                <h2>{content.mainLetter.title},</h2>
                {content.mainLetter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <div className="signature"><span>{content.mainLetter.closing},</span><strong>{content.mainLetter.signature}</strong></div>
                <button className="text-button" onClick={() => setLetterOpen(false)}>Seal letter</button>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
        <div className="open-when">
          <h2>Open when...</h2>
          <div className="letter-grid">
            {content.openWhen.map((letter) => (
              <button
                key={letter.id}
                className={`mini-envelope ${opened.includes(letter.id) ? "opened" : ""}`}
                onClick={() => { setActiveLetter(letter); setOpened((v) => v.includes(letter.id) ? v : [...v, letter.id]); }}
              >
                <Mail size={21} />
                <span>{letter.title}</span>
                {opened.includes(letter.id) && <Check className="letter-check" size={14} />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {activeLetter && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveLetter(null)}>
            <motion.article className="modal-letter" initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setActiveLetter(null)} aria-label="Close letter"><X size={18} /></button>
              <Mail size={28} />
              <h2>{activeLetter.title}</h2>
              <p>{activeLetter.message}</p>
              <div className="signature small"><strong>{content.mainLetter.signature}</strong></div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function GiftWorkshop({ onBack }: { onBack: () => void }) {
  const [activeGift, setActiveGift] = useState<(typeof content.gifts)[number] | null>(null);
  const [opened, setOpened] = useStoredState<string[]>("openedGifts", []);
  const openGift = (gift: (typeof content.gifts)[number]) => {
    setActiveGift(gift);
    setOpened((v) => v.includes(gift.id) ? v : [...v, gift.id]);
  };
  return (
    <section className="page section-page">
      <PageHeader eyebrow="Six little surprises" title="The Gift Workshop" onBack={onBack} />
      <div className="gift-grid">
        {content.gifts.map((gift, i) => (
          <motion.button
            key={gift.id}
            className={`gift-box gift-${i + 1} ${opened.includes(gift.id) ? "is-opened" : ""}`}
            onClick={() => openGift(gift)}
            whileHover={{ y: -7 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="gift-lid" />
            <span className="gift-ribbon-v" />
            <span className="gift-ribbon-h" />
            <span className="gift-bow" />
            <span className="gift-number">0{i + 1}</span>
            {opened.includes(gift.id) && <span className="gift-opened"><Check size={14} /></span>}
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {activeGift && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveGift(null)}>
            <motion.article className="gift-reveal" initial={{ scale: 0.8, y: 30 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setActiveGift(null)} aria-label="Close gift"><X size={18} /></button>
              <Gift size={32} />
              <p className="eyebrow">Your gift</p>
              <h2>{activeGift.title}</h2>
              <p>{activeGift.message}</p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

type TreeDecoration = { id: number; type: "ornament" | "star" | "heart" | "candy" | "gift"; x: number; y: number; color: string };

function ChristmasTree({ onBack }: { onBack: () => void }) {
  const [decorations, setDecorations] = useStoredState<TreeDecoration[]>("treeDecorations", []);
  const [selected, setSelected] = useState<TreeDecoration["type"]>("ornament");
  const [color, setColor] = useState("#DFAEBC");
  const [lights, setLights] = useStoredState<boolean>("treeLights", true);
  const [message, setMessage] = useState("");
  const [selectedDecoration, setSelectedDecoration] = useState<number | null>(null);

  const placeDecoration = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    if (x < 12 || x > 88 || y < 10 || y > 88) return;
    if (selectedDecoration !== null) {
      setDecorations((current) => current.map((decoration) =>
        decoration.id === selectedDecoration ? { ...decoration, x, y } : decoration
      ));
      setMessage("Decoration moved.");
      return;
    }
    setDecorations((current) => [...current, { id: Date.now(), type: selected, x, y, color }]);
  };
  const reset = () => {
    if (window.confirm("Reset all decorations on the tree?")) setDecorations([]);
  };

  return (
    <section className="page section-page tree-page">
      <PageHeader eyebrow="Decorate it together" title="Our Christmas Tree" onBack={onBack} />
      <div className="tree-layout">
        <aside className="decoration-panel">
          <h2>Decorations</h2>
          <div className="decoration-types">
            {([
              ["ornament", "Ornament", Sparkles],
              ["star", "Star", Star],
              ["heart", "Heart", Heart],
              ["candy", "Candy cane", CandyCane],
              ["gift", "Gift", Gift],
            ] as const).map(([type, label, Icon]) => (
              <button
                key={type}
                className={selected === type ? "active" : ""}
                onClick={() => {
                  setSelected(type);
                  if (selectedDecoration !== null) {
                    setDecorations((current) => current.map((decoration) =>
                      decoration.id === selectedDecoration ? { ...decoration, type } : decoration
                    ));
                    setMessage("Decoration changed.");
                  }
                }}
              >
                <Icon size={18} /> {label}
              </button>
            ))}
          </div>
          <h3>Colour</h3>
          <div className="color-options">
            {["#DFAEBC", "#813C4B", "#D4AF70", "#173C32", "#FCF8F1"].map((option) => (
              <button
                key={option}
                style={{ background: option }}
                className={color === option ? "active" : ""}
                onClick={() => {
                  setColor(option);
                  if (selectedDecoration !== null) {
                    setDecorations((current) => current.map((decoration) =>
                      decoration.id === selectedDecoration ? { ...decoration, color: option } : decoration
                    ));
                    setMessage("Colour changed.");
                  }
                }}
                aria-label={`Use ${option}`}
              />
            ))}
          </div>
          {selectedDecoration !== null && (
            <button
              className="remove-decoration"
              onClick={() => {
                setDecorations((current) => current.filter((decoration) => decoration.id !== selectedDecoration));
                setSelectedDecoration(null);
                setMessage("Decoration removed.");
              }}
            >
              <X size={16} /> Remove selected
            </button>
          )}
          <div className="tree-actions">
            <button onClick={() => setLights(!lights)}><Lightbulb size={17} /> {lights ? "Lights off" : "Lights on"}</button>
            <button onClick={reset}><RotateCcw size={17} /> Reset</button>
          </div>
        </aside>
        <div className="tree-stage">
          <div
            className="tree-sky"
            onClick={placeDecoration}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setDecorations((current) => [...current, { id: Date.now(), type: selected, x: 50, y: 55, color }]);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Christmas tree. Tap to place or move a selected decoration"
          >
            <div className="tree-top"><Star size={36} fill="#D4AF70" /></div>
            <div className="tree-tier tier-one" />
            <div className="tree-tier tier-two" />
            <div className="tree-tier tier-three" />
            <div className="tree-trunk" />
            {lights && <div className="tree-light-string" aria-hidden="true">{Array.from({ length: 18 }).map((_, i) => <span key={i} />)}</div>}
            {decorations.map((decoration) => (
              <button
                key={decoration.id}
                className={`tree-decoration dec-${decoration.type}`}
                style={{ left: `${decoration.x}%`, top: `${decoration.y}%`, color: decoration.color }}
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedDecoration(decoration.id);
                  setSelected(decoration.type);
                  setColor(decoration.color);
                  setMessage(decoration.type === "heart" ? "A little reminder: you are loved." : decoration.type === "star" ? "You make ordinary moments shine." : "");
                }}
                aria-label={`Select ${decoration.type}; tap the tree to move it`}
                aria-pressed={selectedDecoration === decoration.id}
              >
                {decoration.type === "ornament" && <span className="ornament-shape" />}
                {decoration.type === "star" && <Star size={20} fill="currentColor" />}
                {decoration.type === "heart" && <Heart size={20} fill="currentColor" />}
                {decoration.type === "candy" && <CandyCane size={21} />}
                {decoration.type === "gift" && <Gift size={20} />}
              </button>
            ))}
          </div>
          {message && <div className="tree-message"><Sparkles size={16} /> {message}</div>}
          <button className="save-button" onClick={() => setMessage(content.treeMessage)}><Save size={17} /> Save this moment</button>
        </div>
      </div>
    </section>
  );
}

function Games({ onBack }: { onBack: () => void }) {
  const [game, setGame] = useState<"match" | "surprise" | "quiz">("match");
  return (
    <section className="page section-page">
      <PageHeader eyebrow="A little play" title="The Games Arcade" onBack={onBack} />
      <div className="game-tabs" role="tablist" aria-label="Mini games">
        <button className={game === "match" ? "active" : ""} onClick={() => setGame("match")}>Gingerbread Match</button>
        <button className={game === "surprise" ? "active" : ""} onClick={() => setGame("surprise")}>Find the Surprise</button>
        <button className={game === "quiz" ? "active" : ""} onClick={() => setGame("quiz")}>Christmas Quiz</button>
      </div>
      <div className="game-shell">
        {game === "match" && <GingerbreadMatch />}
        {game === "surprise" && <FindTheSurprise />}
        {game === "quiz" && <ChristmasQuiz />}
      </div>
    </section>
  );
}

const matchSymbols = [
  { icon: Heart, label: "Heart" }, { icon: Star, label: "Star" }, { icon: Gift, label: "Gift" },
  { icon: Snowflake, label: "Snowflake" }, { icon: CandyCane, label: "Candy cane" }, { icon: TreePine, label: "Tree" },
];

function GingerbreadMatch() {
  const [cards, setCards] = useState(() => [...matchSymbols, ...matchSymbols].sort(() => Math.random() - 0.5).map((item, i) => ({ ...item, id: i, flipped: false, matched: false })));
  const [moves, setMoves] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const complete = cards.every((card) => card.matched);

  const flip = (id: number) => {
    if (selected.length === 2 || cards[id].flipped || cards[id].matched) return;
    const nextSelected = [...selected, id];
    setCards((current) => current.map((card, i) => i === id ? { ...card, flipped: true } : card));
    setSelected(nextSelected);
    if (nextSelected.length === 2) {
      setMoves((value) => value + 1);
      const [a, b] = nextSelected;
      if (cards[a].label === cards[b].label) {
        setCards((current) => current.map((card, i) => i === a || i === b ? { ...card, matched: true } : card));
        setSelected([]);
      } else {
        window.setTimeout(() => {
          setCards((current) => current.map((card, i) => i === a || i === b ? { ...card, flipped: false } : card));
          setSelected([]);
        }, 700);
      }
    }
  };
  const reset = () => {
    setCards([...matchSymbols, ...matchSymbols].sort(() => Math.random() - 0.5).map((item, i) => ({ ...item, id: i, flipped: false, matched: false })));
    setMoves(0);
    setSelected([]);
  };
  return (
    <div className="match-game">
      <div className="game-scorebar"><span>Moves: {moves}</span><button onClick={reset}><RotateCcw size={15} /> Reset</button></div>
      {complete && <div className="completion-banner"><Trophy size={18} /><span>{content.matchReward}</span></div>}
      <div className="memory-grid">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <button key={card.id} className={`memory-card ${card.flipped || card.matched ? "flipped" : ""} ${card.matched ? "matched" : ""}`} onClick={() => flip(i)}>
              <span className="memory-back"><Sparkles size={18} /></span>
              <span className="memory-face"><Icon size={28} /></span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FindTheSurprise() {
  const [found, setFound] = useState(false);
  const [opened, setOpened] = useState<number[]>([]);
  const surprise = 3;
  const choose = (index: number) => {
    if (opened.includes(index)) return;
    setOpened((current) => [...current, index]);
    if (index === surprise) setFound(true);
  };
  return (
    <div className="surprise-game">
      <p className="game-instruction">{found ? "You found the little surprise!" : "Choose a gift and see what is inside."}</p>
      <div className="surprise-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <button key={i} className={`surprise-gift ${opened.includes(i) ? "opened" : ""}`} onClick={() => choose(i)}>
            {opened.includes(i) ? (i === surprise ? <><Sparkles size={28} /><strong>You found it</strong></> : <><X size={22} /><span>Try again</span></>) : <Gift size={32} />}
          </button>
        ))}
      </div>
      {found && <div className="completion-banner"><Heart size={18} /><span>You are my favourite surprise, every single day.</span></div>}
    </div>
  );
}

function ChristmasQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const question = content.quiz[questionIndex];
  const finished = questionIndex >= content.quiz.length;

  const answer = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    if (index === question.correct) setScore((value) => value + 1);
  };
  const next = () => { setQuestionIndex((value) => value + 1); setSelected(null); };
  const reset = () => { setQuestionIndex(0); setSelected(null); setScore(0); };
  if (finished) return (
    <div className="quiz-finish"><Trophy size={32} /><h3>You scored {score} out of {content.quiz.length}</h3><p>Every answer was more fun because we could share it together.</p><button className="primary-button compact" onClick={reset}>Try again</button></div>
  );
  return (
    <div className="quiz">
      <p className="quiz-count">Question {questionIndex + 1} of {content.quiz.length}</p>
      <h3>{question.question}</h3>
      <div className="quiz-answers">
        {question.answers.map((answerText, i) => (
          <button key={answerText} onClick={() => answer(i)} className={selected !== null && i === question.correct ? "correct" : selected === i ? "wrong" : ""}>
            {answerText}{selected !== null && i === question.correct && <Check size={17} />}
          </button>
        ))}
      </div>
      {selected !== null && <button className="primary-button compact" onClick={next}>Next question <ChevronRight size={17} /></button>}
    </div>
  );
}

function MusicRoom({ onBack }: { onBack: () => void }) {
  return (
    <section className="page section-page">
      <PageHeader eyebrow="A cozy listening corner" title={content.music.title} onBack={onBack} />
      <p className="music-description">{content.music.description}</p>
      <div className="music-room-layout">
        <div className="album-art">
          <div className="vinyl"><div /></div>
          <div className="album-cover"><TreePine size={54} /><span>For you</span></div>
        </div>
        <div className="player-card">
          <p className="eyebrow">Made for you</p>
          <h2>{content.music.title}</h2>
          <p className="artist">A YouTube playlist</p>
          <a className="youtube-button" href={content.music.playlistUrl} target="_blank" rel="noreferrer">
            <Play size={20} fill="currentColor" /> Open in YouTube
          </a>
          <p className="external-note"><ExternalLink size={14} /> Playback is handled by YouTube.</p>
        </div>
      </div>
    </section>
  );
}

function FinalSurprise({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="page final-page">
      <Snowfall />
      <button className="back-button final-back" onClick={onBack}><ArrowLeft size={17} /> Village</button>
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.div className="final-envelope-wrap" key="sealed" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: 20 }}>
            <p className="eyebrow">One last little gift</p>
            <button className="final-envelope" onClick={() => setOpen(true)} aria-label="Open final Christmas surprise">
              <Sparkles size={30} />
              <span>Open me</span>
            </button>
          </motion.div>
        ) : (
          <motion.article className="final-letter" key="open" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <TreePine size={38} />
            <p className="eyebrow">Merry Christmas, my love</p>
            {content.finalLetter.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="signature"><strong>{content.mainLetter.signature}</strong></div>
            <div className="final-stars" aria-hidden="true">{Array.from({ length: 8 }).map((_, i) => <Star key={i} size={12} fill="currentColor" />)}</div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
