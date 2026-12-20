import { useState } from "react";
import roamGlobe from "../assets/roam-globe.jpg";
import { FaxHead, LocalTime, Paper } from "../components/Decor";
import { HandCircle } from "../components/HandCircle";
import { Cancel, DateStamp, Spark } from "../components/Mark";
import { TornFace } from "../components/TornFace";
import { email, links } from "../data/socials";
import { year } from "../lib/clock";

export function PostcardPage() {
  const [flipped, setFlipped] = useState(false);
  const [message, setMessage] = useState("");

  const send = () => {
    const query = new URLSearchParams({ subject: "a postcard from your site", body: message });
    // mail apps show + literally
    location.href = `mailto:${email}?${query.toString().replace(/\+/g, "%20")}`;
  };

  return (
    <article className="spread write">
      <Paper seed={19} />
      <div className="sun" />
      <div className="block" />
      <FaxHead page={2} />
      <div className="meta">
        <span>
          status: live — <LocalTime />
        </span>
        <span>back cover</span>
      </div>

      <span className="tagline">contact</span>
      <h2 className="wb">
        <span>get in</span>
        <span>touch.</span>
      </h2>

      <div className={`postcard${flipped ? " flipped" : ""}`}>
        <div className="pc-body">
          <div className="pc-side pc-back" inert={flipped}>
            <header className="pc-head">
              <strong>post card</strong>
            </header>
            <div className="pc-msg">
              <label className="tiny" htmlFor="pc-text">
                message
              </label>
              <textarea
                id="pc-text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="dear lesley —"
              />
              <div className="pc-actions">
                <button type="button" className="tag s-black" onClick={send}>
                  <TornFace seed={8}>post it →</TornFace>
                </button>
                <span className="tiny">opens your mail app</span>
              </div>
            </div>
            <div className="pc-rule" />
            <div className="pc-addr">
              <div className="pc-stamps">
                <div className="postmark" aria-hidden="true">
                  <DateStamp color="var(--ink)" />
                  <Cancel className="cancel" color="var(--ink)" />
                </div>
                <div className="postage-wrap" aria-hidden="true">
                  <div className="postage">
                    <div className="art">
                      <Spark className="mk" />
                      <span className="tiny">
                        usa
                        <br />
                        {year()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <span className="to tiny">to:</span>
              <a className="mail" href={`mailto:${email}`}>
                {email}
                <HandCircle />
              </a>
              <ul className="addr">
                {links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <button type="button" className="pc-flip" onClick={() => setFlipped(true)}>
              turn over ↻
            </button>
          </div>

          <div className="pc-side pc-front" inert={!flipped}>
            <span className="pcf-top" aria-hidden="true">
              a note
              <br />
              for lesley
            </span>
            <dl className="pcf-grid">
              <dt>from</dt>
              <dd>you</dd>
              <dt>to</dt>
              <dd>lesley</dd>
              <dt>about</dt>
              <dd className="wide">jobs, side projects, coffee</dd>
            </dl>
            <div className="pcf-globe" aria-hidden="true">
              <img src={roamGlobe} alt="" draggable={false} />
              <svg className="pcf-pin" viewBox="0 0 24 34">
                <path d="M12 33C12 33 2 20.5 2 12a10 10 0 0 1 20 0c0 8.5-10 21-10 21Z" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </div>
            <strong className="pcf-word">
              say <span>hi.</span>
            </strong>
            <span className="pcf-no">
              <i>no.</i>lh 003
            </span>
            <span className="pcf-vert" aria-hidden="true">
              lesleyhou.com
            </span>
            <button type="button" className="pc-flip" onClick={() => setFlipped(false)}>
              turn over ↻
            </button>
          </div>
        </div>
        <i className="tape" style={{ left: "42%", top: -12, rotate: "-3deg" }} />
      </div>

      <p className="colophon">
        made with{" "}
        <span role="img" aria-label="love">
          💌
        </span>
      </p>
    </article>
  );
}
