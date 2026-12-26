import { useState, useEffect, useRef } from "react";
import { hubs, info } from "../lib/catalog.mjs";
import { site } from "../lib/data.mjs";
const langs =
  "en bn hi ur id es pt fr de ar zh ja ko it ru tr vi th nl pl fa ta te mr gu pa ms fil sw ne my uk he el sv da fi cs ro hu no sk bg hr ca sr lt lv et sl am af km kn ml si az uz".split(
    " ",
  );
const topics = hubs.map((x) => [x.path, x.name]);
const links = [
  ["/tools/", "All calculators"],
  ["/blog/", "Health guides"],
  ["/about/", "About us"],
];
export function Header({ brand, path }) {
  const [menu, show] = useState(""),
    [lang, set] = useState("en"),
    [msg, status] = useState(""),
    [choices, options] = useState(["en"]);
  const ref = useRef(),
    active = useRef(0);
  async function change(code, manual) {
    const rev = ++active.current;
    set(code);
    status("");
    if (manual)
      try {
        localStorage.setItem("hcpLang", code);
      } catch {}
    if (code === "en") {
      if (manual) location.reload();
      return;
    }
    try {
      if (!window.Translator) throw Error();
      const pair = { sourceLanguage: "en", targetLanguage: code };
      const state = await Translator.availability(pair);
      if (rev !== active.current) return;
      if (state === "unavailable" || (!manual && state !== "available"))
        throw Error();
      status("Preparing translation…");
      const model = await Translator.create(pair);
      try {
        const { translate } = await import("../lib/translate.mjs");
        await translate(model, code, () => rev === active.current);
        if (rev === active.current)
          status("Machine translation · Check original wording");
      } finally {
        model.destroy();
      }
    } catch {
      if (rev === active.current)
        status(
          "Use browser translation or open the public page in Google Translate.",
        );
    }
  }
  useEffect(() => {
    const list = Array.from(
      new Set([
        ...langs,
        ...navigator.languages
          .map((x) => x.split("-")[0])
          .filter((c) => /^[a-z]{2,3}$/.test(c)),
      ]),
    );
    options(list);
    let code = navigator.language.split("-")[0];
    try {
      code = localStorage.getItem("hcpLang") || code;
    } catch {}
    if (list.includes(code) && code !== "en" && window.Translator)
      change(code, false);
    const close = (e) => {
      if (e.key === "Escape")
        ref.current?.querySelector('button[aria-expanded="true"]')?.focus();
      if (e.key === "Escape" || !ref.current?.contains(e.target)) show("");
    };
    const breakpoint = window.matchMedia("(min-width:851px)");
    const reset = () => show("");
    breakpoint.addEventListener("change", reset);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      active.current++;
      breakpoint.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  const hover = useRef(false);
  function enter(e) {
    if (
      e.pointerType === "mouse" &&
      window.matchMedia("(min-width:851px) and (hover:hover)").matches &&
      menu !== "topics"
    ) {
      hover.current = true;
      show("topics");
    }
  }
  function closeHover() {
    if (menu === "topics") {
      hover.current = false;
      show("");
    }
  }
  const btn = (id, label) => (
    <button
      aria-expanded={menu === id}
      aria-label={
        id === "language" ? "Language: " + lang.toUpperCase() : undefined
      }
      aria-controls={menu === id ? "header-panel" : undefined}
      onPointerEnter={id === "topics" ? enter : undefined}
      onKeyDown={(e) => {
        if (id === "topics" && e.key === "ArrowDown") {
          e.preventDefault();
          show("topics");
          requestAnimationFrame(() =>
            ref.current?.querySelector(".menu a")?.focus(),
          );
        }
      }}
      onClick={(e) => {
        if (id === "topics" && menu === id && hover.current && e.detail) {
          hover.current = false;
          return;
        }
        hover.current = false;
        show(menu === id ? "" : id);
      }}
    >
      {label}
    </button>
  );
  return (
    <header
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") closeHover();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          show("");
      }}
      ref={ref}
      className="mast"
    >
      {brand}
      <nav
        aria-label="Primary"
        onPointerOver={(e) => {
          if (e.target.closest("a")) closeHover();
        }}
      >
        {btn(
          "topics",
          <>
            <span>Calculators</span>
            <svg
              className="chevron"
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M3 5.5 8 10.5 13 5.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>,
        )}
        <a href="/blog/">Health guides</a>
        <a href="/editorial-policy/">Our methods</a>
        <a href="/about/">About</a>
      </nav>
      <div className="actions">
        {btn(
          "language",
          <>
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4" ry="10" />
              <path d="M2 12h20" />
            </svg>
            {lang.toUpperCase()}
          </>,
        )}
        <span className="mobile">
          {btn("mobile", menu === "mobile" ? "Close" : "Menu")}
        </span>
      </div>
      {menu === "language" ? (
        <div id="header-panel" className="fly lang">
          <label>
            Page language
            <select value={lang} onChange={(e) => change(e.target.value, true)}>
              {choices.map((c) => (
                <option key={c} value={c}>
                  {typeof Intl.DisplayNames === "function"
                    ? new Intl.DisplayNames([c], { type: "language" }).of(c)
                    : c}
                </option>
              ))}
            </select>
          </label>
          <p>
            Automatic when your browser has the language installed. Choosing a
            language may download a translation model. Check medical terms in
            English.
          </p>
          <div role="status">{msg}</div>
          {lang !== "en" && (
            <>
              <button onClick={() => change(lang, true)}>
                Translate on device
              </button>{" "}
              <a
                href={
                  "https://translate.google.com/translate?sl=en&tl=" +
                  lang +
                  "&u=" +
                  encodeURIComponent(site + path)
                }
                rel="noreferrer"
                target="_blank"
              >
                Google Translate ↗
              </a>
            </>
          )}
        </div>
      ) : menu ? (
        <div id="header-panel" className="fly menu">
          {(menu === "topics"
            ? [links[0], ["/", "Adult BMI"], links[1], ...topics]
            : [...links, ...topics, ["/editorial-policy/", "Our methods"]]
          ).map(([url, n]) => (
            <a key={url} href={url}>
              <span>{n}</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 8h10M8 3l5 5-5 5" />
              </svg>
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}
export function Footer({ brand }) {
  return (
    <footer className="end">
      <div className="cols">
        <div>
          {brand}
          <p>
            Explore your numbers, check the math and understand the limits of
            each estimate.
          </p>
          <a href="/editorial-policy/">How we check our work ↗</a>
        </div>
        {[
          [
            "Explore",
            ...links.slice(0, 2),
            ["/", "Adult BMI"],
            ["/rss.xml", "RSS feed"],
          ],
          ["Topics", ...topics],
          [
            "Information",
            ...info.map((x) => [
              x.path,
              x.id === "author/sowrav-hasan"
                ? "Meet the author"
                : x.id === "about"
                  ? "About us"
                  : x.name,
            ]),
            ["/sitemap.xml", "Sitemap"],
          ],
        ].map(([name, ...items]) => (
          <div key={name}>
            <strong>{name}</strong>
            {items.map(([url, label]) => (
              <a key={url} href={url}>
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <p>
        For general education. Estimates cannot diagnose illness or replace
        personal medical advice.
      </p>
      <div className="credit">
        <span>© HealthCalcPro</span>
        <span>
          Designed &amp; developed by{" "}
          <a
            href="https://sowravhasan.pages.dev/"
            rel="noopener"
            target="_blank"
          >
            Sowrav Hasan ↗
          </a>
        </span>
        <a href="#main">Back to top ↑</a>
      </div>
    </footer>
  );
}
