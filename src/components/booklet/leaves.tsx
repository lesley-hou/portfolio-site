import { Fragment, type ReactNode } from "react";
import { education, graduated } from "../../data/education";
import { experiences } from "../../data/experiences";
import { projects } from "../../data/projects";
import { skills } from "../../data/skills";
import { stamps } from "../../data/stamps";
import { year } from "../../lib/clock";
import { Mark } from "../Mark";
import { Page } from "./Page";

interface Leaf {
  front: ReactNode;
  back?: ReactNode;
  cover?: boolean;
}

const [languages, frameworks, infra] = skills;

const works = (from: number) =>
  projects.slice(from, from + 2).map((p, i) => (
    <div key={p.name} className="work">
      <span className={`sw s-${stamps[from + i].fill}`}>{stamps[from + i].num}</span>
      <b>{p.name}</b>
      <small>{p.kind}</small>
      <p>{p.description}</p>
      {/* copied into every strip */}
      {p.link && (
        <a className="url" href={p.link.href} target="_blank" rel="noreferrer" tabIndex={-1}>
          {p.link.label} ↗
        </a>
      )}
    </div>
  ));

export const leaves: Leaf[] = [
  {
    cover: true,
    front: (
      <div className="cover">
        <span className="m">
          <span>lesley hou</span>
          <span>{year()}</span>
        </span>
        <Mark className="logo" color="var(--pink)" />
        <span className="m">
          <span>selected works</span>
        </span>
        <span className="dots" />
      </div>
    ),
    back: (
      <Page left n="i" kind="inside" title="manifesto" deco={<span className="ht" />}>
        <ol className="rules">
          <li>
            <span>stay close to the problem.</span>
          </li>
          <li>
            <span>
              <mark>ask why</mark> more than how.
            </span>
          </li>
          <li>
            <span>learn the business behind the code.</span>
          </li>
          <li>
            <span>make it work, then make it nice.</span>
          </li>
        </ol>
      </Page>
    ),
  },
  {
    front: (
      <Page n="1" kind="banded" title="experience" deco={<span className="band" />}>
        {experiences.map((e, i) => (
          <div key={e.company} className="row">
            <b>{i === 0 ? <mark>{e.company}</mark> : e.company}</b>
            <time>{e.years}</time>
            <small>{e.title}</small>
          </div>
        ))}
      </Page>
    ),
    back: (
      <Page left n="2" title="selected works">
        {works(0)}
      </Page>
    ),
  },
  {
    front: <Page n="3">{works(2)}</Page>,
    back: (
      <Page left n="4" title={languages.label}>
        <p className="langs">
          {languages.items.map((k, i) => (
            <Fragment key={k}>
              <span>
                {k}
                {i < languages.items.length - 1 && <i>{"\u00a0/"}</i>}
              </span>{" "}
            </Fragment>
          ))}
        </p>
      </Page>
    ),
  },
  {
    front: (
      <Page n="5" title="toolbox">
        <h4 className="sub">{frameworks.label}</h4>
        <ul className="fw">
          {frameworks.items.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
        <h4 className="sub">{infra.label}</h4>
        <ol className="infra">
          {infra.items.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ol>
      </Page>
    ),
    back: (
      <Page left n="6" title="education" deco={<span className="yr">{graduated}</span>}>
        {education.map((e) => (
          <div key={e.school} className="row">
            <b>{e.school}</b>
            <small>
              {e.program} · {graduated}
            </small>
          </div>
        ))}
        <p className="grad">graduated with distinction, june {graduated}.</p>
      </Page>
    ),
  },
  {
    front: (
      <div className="page endpaper">
        <Mark className="endmark" color="var(--pink)" />
      </div>
    ),
  },
];
