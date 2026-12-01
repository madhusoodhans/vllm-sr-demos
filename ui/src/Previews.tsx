/* Small drawn previews for the demo cards: what each demo does at a glance, until a screenshot is set in config.json.
 * Purely decorative (aria-hidden); a demo without one falls back to its title initial. */
import type { ReactNode } from "react";
import { Check, ShieldCheck, ShieldAlert, ShieldX, Bot } from "lucide-react";
import styles from "./Previews.module.css";

function ReceiptPreview() {
  return (
    <div className={styles.receiptScene}>
      <div className={styles.paper}>
        <span className={styles.paperHead} />
        {[72, 54, 64, 46].map((w, i) => <span key={i} className={styles.paperLine} style={{ width: `${w}%` }} />)}
        <span className={styles.paperTotal} />
      </div>
      <ul className={styles.checks}>
        {["Receipt", "Readable", "No added text"].map((c) => (
          <li key={c}><Check size={12} strokeWidth={2} />{c}</li>
        ))}
      </ul>
    </div>
  );
}

function ReturnsPreview() {
  return (
    <div className={styles.chatScene}>
      <span className={`${styles.bubble} ${styles.customer}`}>My kettle arrived cracked</span>
      <span className={styles.decision}><ShieldCheck size={12} strokeWidth={2} />In policy</span>
      <span className={`${styles.bubble} ${styles.agent}`}>A refund is on its way</span>
    </div>
  );
}

function FigurePreview() {
  return (
    <div className={styles.figScene}>
      <div className={styles.chart}>
        <div className={styles.bars}>
          {[44, 70, 56, 86].map((h, i) => <span key={i} className={styles.bar} style={{ height: `${h}%` }} />)}
        </div>
        <span className={styles.flagBox} />
      </div>
      <ul className={styles.checks}>
        <li><Check size={12} strokeWidth={2} />Title</li>
        <li className={styles.failed}><ShieldX size={12} strokeWidth={2} />Axis label</li>
      </ul>
    </div>
  );
}

function PipPreview() {
  const cells = Array.from({ length: 15 }, (_, i) => i);
  return (
    <div className={styles.board}>
      {cells.map((c) => (
        <span key={c} className={`${styles.cell} ${c === 7 ? styles.hot : ""} ${c === 5 ? styles.pip : ""}`}>
          {c === 5 && <Bot size={16} strokeWidth={1.75} />}
        </span>
      ))}
    </div>
  );
}

function WatchPreview() {
  return (
    <div className={styles.watchScene}>
      <div className={styles.screen}>
        <span className={styles.screenBar} />
        <span className={styles.screenLine} />
        <span className={styles.screenBtn} />
      </div>
      <ul className={styles.checks}>
        <li><Check size={12} strokeWidth={2} />Open page</li>
        <li className={styles.ask}><ShieldAlert size={12} strokeWidth={2} />Ask a person</li>
      </ul>
    </div>
  );
}

const PREVIEWS: Record<string, () => ReactNode> = { receipt: ReceiptPreview, returns: ReturnsPreview, figureCoach: FigurePreview, pipsEscape: PipPreview, agentWatch: WatchPreview };

export function Preview({ id, title }: { id: string; title: string }) {
  const Drawn = PREVIEWS[id];
  return <div className={styles.preview} aria-hidden="true">{Drawn ? <Drawn /> : <span className={styles.initial}>{title.charAt(0)}</span>}</div>;
}
