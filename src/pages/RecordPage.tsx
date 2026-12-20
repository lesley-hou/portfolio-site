import { useEffect, useState } from "react";
import { Clipping } from "../components/Clipping";
import { Decal } from "../components/Decal";
import { FaxHead, Paper } from "../components/Decor";
import { Stamp } from "../components/Stamp";
import { education, graduated, honors } from "../data/education";
import { experiences } from "../data/experiences";
import { skills } from "../data/skills";
import { resume } from "../data/socials";
import { stamps, type StampData } from "../data/stamps";
import { raise } from "../lib/drag";
import { seeded } from "../lib/random";

interface OpenClip {
  stamp: StampData;
  anchor: DOMRect;
  z: number;
  tilt: number;
  jitter: number;
  extraTape: boolean;
}

const rand = seeded(77);

export function RecordPage() {
  const [clips, setClips] = useState<OpenClip[]>([]);
  const close = (id: string) => setClips((cs) => cs.filter((c) => c.stamp.id !== id));

  const toggle = (stamp: StampData, el: HTMLElement) => {
    if (clips.some((c) => c.stamp.id === stamp.id)) return close(stamp.id);
    const tilt = +((rand() - 0.5) * 4).toFixed(1);
    const jitter = (rand() - 0.5) * 90;
    const extraTape = rand() > 0.5;
    const clip = { stamp, anchor: el.getBoundingClientRect(), z: raise(), tilt, jitter, extraTape };
    setClips((cs) => [...cs, clip]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setClips([]);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <article className="spread record">
      <Paper seed={12} />
      <div className="sun" />
      <FaxHead page={1} />
      <header className="runhead tiny">
        <span>lesley hou — about & work</span>
        <span>p. 02</span>
      </header>

      <section className="copy">
        <span className="kicker">p. 02 — about & work</span>
        <h2>about & work.</h2>
        <p className="dek">what i've built, where i've worked, and what i'm up to now.</p>
        <div className="cols">
          <div>
            <h3>about</h3>
            <p className="drop">
              hi! my name is lesley and i like <span className="hl">building things.</span> i studied computer science
              and business at western university and ivey business school, and these days i'm a software engineer at
              hubspot. when i'm not coding, i'm usually designing something or planning my next trip.
            </p>
            <h3>education</h3>
            <ul className="edu">
              {education.map((e) => (
                <li key={e.school}>
                  <b>{e.school}</b>
                  {e.program} · {graduated}
                </li>
              ))}
            </ul>
            <p className="honors">{honors.join(" · ")}</p>
          </div>
          <div>
            <h3>experience</h3>
            {experiences.map((e, i) => (
              <div key={e.company} className="job">
                <a href={e.link} target="_blank" rel="noreferrer">
                  {i === 0 ? <span className="hl">{e.company}</span> : e.company} ↗
                </a>
                <span className="when">
                  {e.title} · {e.years}
                </span>
                <p>{e.description}</p>
              </div>
            ))}
            <a className="pdf" href={resume} target="_blank" rel="noreferrer">
              full résumé — pdf ↗
            </a>
          </div>
        </div>
      </section>

      <section className="works" aria-label="selected works">
        <span className="kicker">selected works — press to open, drag to move</span>
        {stamps.map((s, i) => (
          <Stamp
            key={s.id}
            stamp={s}
            index={i}
            open={clips.some((c) => c.stamp.id === s.id)}
            onToggle={(el) => toggle(s, el)}
          />
        ))}
        <Decal kind="star" size={54} rotate={12} style={{ left: "84%", top: "27%" }} />
        <Decal kind="heart" size={46} rotate={-14} style={{ left: "18%", top: "52%" }} />
        <Decal kind="smiley" size={60} rotate={-8} style={{ left: "80%", top: "72%" }} />
      </section>

      <section className="toolbox">
        <span className="kicker">toolbox</span>
        <Decal kind="sparkle" size={52} rotate={10} style={{ right: 72, top: -24 }} />
        <dl>
          {skills.map((g) => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd>{g.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      {clips.map((c) => (
        <Clipping key={c.stamp.id} {...c} onClose={() => close(c.stamp.id)} />
      ))}
    </article>
  );
}
