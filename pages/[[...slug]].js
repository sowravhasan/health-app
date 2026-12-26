import { Header, Footer } from "../components/Chrome";
import { metadata, questions } from "../lib/search.mjs";
import Head from "next/head";
import { useState } from "react";
import { groups, refs, tools, site, solve } from "../lib/data.mjs";
import { pages, info, hubs } from "../lib/catalog.mjs";
import { articles } from "../lib/guides.mjs";
import Calculator from "../components/Calculator";
export function getStaticPaths() {
  return {
    paths: pages.map((p) => ({
      params: { slug: p.path.split("/").filter(Boolean) },
    })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  const path = "/" + (params.slug || []).map((s) => s + "/").join("");
  const p = pages.find((x) => x.path === path);
  const light = ({ name, desc, path, group }) => ({ name, desc, path, group });
  const articlesWithGroup = articles.map((a) => ({
    ...light(a),
    tool: a.tool,
    group: tools.find((t) => t.id === a.tool).group,
  }));
  const index = path === "/tools/" || path === "/blog/";
  const group = p.tool ? tools.find((t) => t.id === p.tool).group : p.group;
  const home = path === "/";
  const related = articlesWithGroup
    .filter((a) => a.group === group && a.path !== path)
    .sort(
      (a, b) =>
        Number(b.tool === (p.tool || p.id)) -
        Number(a.tool === (p.tool || p.id)),
    );
  const current = tools.find((t) => t.id === p.tool);
  const list = index
    ? path === "/tools/"
      ? tools.map(light)
      : articlesWithGroup
    : home
      ? [
          "bmi-waist",
          "body-fat",
          "calorie",
          "ideal-weight",
          "macro",
          "sleep-duration",
        ].map((id) => light(tools.find((t) => t.id === id)))
      : tools
          .filter((t) => t.group === group && t.path !== path && t !== current)
          .map(light);
  return {
    props: {
      p: JSON.parse(JSON.stringify(p)),
      list,
      related: home
        ? [articlesWithGroup[6], articlesWithGroup[17], articlesWithGroup[22]]
        : related,
      index,
      group: group ?? null,
    },
  };
}
function Cards({ items }) {
  return (
    <div className="grid">
      {items.map((t) => (
        <a className="card" href={t.path} key={t.path}>
          <small>
            {groups[t.group]} <b>↗</b>
          </small>
          <h3>{t.name}</h3>
          <p>{t.desc}</p>
        </a>
      ))}
    </div>
  );
}
function Reference({ id }) {
  return (
    <p className="ref">
      Further reading · <a href={refs[id][1]}>{refs[id][0]} ↗</a>
    </p>
  );
}
function Directory({ items }) {
  const [q, set] = useState(""),
    [g, choose] = useState("");
  const visible = items.filter(
    (t) =>
      (g === "" || t.group === +g) &&
      (t.name + " " + t.desc + " " + groups[t.group])
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <div className="filter">
        <input
          aria-label="Search"
          type="search"
          placeholder="Search by topic or keyword"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
        <select
          aria-label="Topic"
          value={g}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">All topics</option>
          {groups.map((x, i) => (
            <option key={x} value={i}>
              {x}
            </option>
          ))}
        </select>
      </div>
      <p aria-live="polite">
        {visible.length
          ? visible.length + " results"
          : "No matches. Try a shorter search or choose all topics."}
      </p>
      <Cards items={visible} />
    </>
  );
}
function Topics() {
  return (
    <div className="topics">
      {hubs.map((x, i) => (
        <a href={x.path} key={x.path}>
          <span>0{i + 1}</span>
          {x.name}
        </a>
      ))}
    </div>
  );
}
function Method({ t }) {
  const v = t.inputs.map((x) => x.value),
    [n, u, d] = solve(t, v);
  return (
    <div className="reading">
      <h2>How it works</h2>
      <p>{t.rule}</p>
      <h3>Worked example</h3>
      <dl>
        {t.inputs.map((x) => (
          <div key={x.label}>
            <dt>{x.label}</dt>
            <dd>{x.value}</dd>
          </div>
        ))}
        <div>
          <dt>Result</dt>
          <dd>
            {n} {u}
          </dd>
        </div>
      </dl>
      <p>{d}</p>
      <h3>What to keep in mind</h3>
      <p>{t.note}</p>
      {t.id === "bmi" && (
        <>
          <h3>Adult BMI categories</h3>
          <dl>
            {[
              ["Below 18.5", "Underweight"],
              ["18.5 to below 25", "Healthy weight"],
              ["25 to below 30", "Overweight"],
              ["30 and above", "Obesity"],
            ].map(([x, y]) => (
              <div key={x}>
                <dt>{x}</dt>
                <dd>{y}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <Reference id={t.source} />
    </div>
  );
}
const brand = (
  <a className="brand" href="/">
    <svg viewBox="0 0 40 40" width="36" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#076357" />
      <path
        stroke="#d8fc9b"
        fill="none"
        strokeWidth="3"
        strokeLinejoin="round"
        d="M5 21h8l4-11 6 20 4-9h8"
      />
    </svg>
    HealthCalc<span>Pro</span>
  </a>
);
export default function Page({ p, list, related, index, group }) {
  const home = p.path === "/",
    t = tools.find((t) => t.path === p.path),
    other = tools.find((t) => t.id === p.tool);
  const { title, description, image } = metadata(p);
  const question = questions[p.id || p.path];
  const url = site + p.path;
  const profile = "/author/sowrav-hasan/";
  const person = {
    "@type": "Person",
    "@id": site + profile + "#person",
    name: "Sowrav Hasan",
    url: site + profile,
    jobTitle: "Web Developer and AI Automation Specialist",
    sameAs: ["https://sowravhasan.pages.dev/"],
  };
  const schema = {
    "@context": "https://schema.org",
    "@type":
      p.path === profile
        ? "ProfilePage"
        : t
          ? "WebApplication"
          : p.tool
            ? "Article"
            : index || list.length
              ? "CollectionPage"
              : "WebPage",
    name: p.name,
    url,
    description,
    image: site + image,
    ...(p.path === profile ? { mainEntity: person } : {}),
    ...(t ? { creator: person } : {}),
    ...(p.tool
      ? { author: person, headline: p.name, citation: refs[p.source][1] }
      : {}),
    ...(t
      ? {
          applicationCategory: "HealthApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
        }
      : {}),
  };
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/logo-32.png" />
        <link rel="icon" type="image/svg+xml" sizes="any" href="/icons/favicon.svg?v=6" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content={p.tool ? "article" : "website"} />
        <meta property="og:image" content={site + image} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:secure_url" content={site + image} />
        <meta property="og:locale" content="en_US" />
        {p.tool && <meta property="article:author" content={site + profile} />}
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta property="og:site_name" content="HealthCalcPro" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={title} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={site + image} />
        <meta name="twitter:image:alt" content={title} />
        <meta name="google-adsense-account" content="ca-pub-1255729468967104" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="google-site-verification"
          content="7fe_ntN0HmnJS2FmZK4TVV9eWXZa2RPhGTA6Nedi0G4"
        />
        <meta
          name="google-site-verification"
          content="VaitrFP6BK1LpbGgIGRHBr5YSIzDmip54v4dHzpSIww"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header brand={brand} path={p.path} />
      <main id="main">
        {t ? (
          <section className="hero">
            <div>
              <a className="tag" href={hubs[group].path}>
                {home ? "Health Calculator Pro" : groups[group]} ↗
              </a>
              <h1>
                {home ? (
                  <>
                    BMI calculator
                    <br />
                    <em>for adults</em>
                  </>
                ) : (
                  t.name
                )}
              </h1>
              <p>{p.desc}</p>
              <a href={home ? "/tools/" : "#method"}>
                {home
                  ? "Explore all " + tools.length + " calculators"
                  : "See formula and example"}{" "}
                →
              </a>
            </div>
            <Calculator key={p.path} tool={t} />
          </section>
        ) : (
          <div className="intro">
            <a className="tag" href={group === null ? "/" : hubs[group].path}>
              {group === null ? "HealthCalc Pro" : groups[group]} /
            </a>
            <h1>{p.name}</h1>
            <p>{p.desc}</p>
          </div>
        )}
        {(t || p.tool || p.id === "about") && (
          <div className="byline">
            <span>
              {p.tool ? "Guide by" : "Created by"}{" "}
              <a href={profile}>Sowrav Hasan</a>
            </span>
            <a href="/editorial-policy/">Methods &amp; review status ↗</a>
          </div>
        )}
        {question && (
          <section className="reading">
            <h2>{question[0]}</h2>
            <p>{question[1]}</p>
          </section>
        )}
        {index && <Directory items={list} />}
        {p.tool && (
          <article className="reading">
            <h2>A practical example</h2>
            <p>{p.example}</p>
            <h2>Putting it into practice</h2>
            <p>{p.action}</p>
            <h2>How the calculation works</h2>
            <p>{other.rule}</p>
            <p>{other.note}</p>
            <Reference id={other.source} />
            {p.source !== other.source && <Reference id={p.source} />}
            <a href="/editorial-policy/">Editorial policy and limitations</a>
            <h2>Try the numbers</h2>
            <a href={other.path}>{other.name} ↗</a>
            <Calculator key={other.id} tool={other} />
          </article>
        )}
        {p.text && (
          <article className="reading">
            {p.path === profile && (
              <div className="byline">
                <b className="monogram">SH</b>
                <a href="https://sowravhasan.pages.dev/">View my portfolio ↗</a>
                <a href="/contact/">Contact me</a>
              </div>
            )}
            {p.text.map((x, i) =>
              i % 2 ? <p key={i}>{x}</p> : <h2 key={i}>{x}</h2>,
            )}
            {p.path === profile && (
              <>
                <h2>More projects by Sowrav Hasan</h2>
                <ul>
                  <li>
                    <a href="https://bdcgpacalculator.netlify.app/">
                      BD CGPA Calculator ↗
                    </a>{" "}
                    for semester grades and academic planning
                  </li>
                  <li>
                    <a href="https://bdbillcalculator.netlify.app/">
                      Bangladesh Electricity Bill Calculator ↗
                    </a>{" "}
                    for estimating household costs
                  </li>
                  <li>
                    <a href="https://pixira.pages.dev/">Pixira ↗</a> for
                    browser-based image editing and conversion
                  </li>
                </ul>
                <a href="/editorial-policy/">Read the editorial policy</a>
              </>
            )}
            {p.id === "contact" && (
              <a href="mailto:sowravhasan101@gmail.com">
                sowravhasan101@gmail.com ↗
              </a>
            )}
          </article>
        )}
        {home && (
          <>
            <h2>Browse by topic</h2>
            <Topics />
          </>
        )}
        {!index && list.length > 0 && (
          <>
            <h2>{home ? "Popular calculators" : "Related calculators"}</h2>
            <Cards items={t || p.tool ? list.slice(0, 6) : list} />
          </>
        )}
        {t && (
          <section id="method">
            <Method t={t} />
          </section>
        )}
        {!!related.length && (
          <>
            <h2>Practical guides</h2>
            <Cards items={t || p.tool ? related.slice(0, 3) : related} />
          </>
        )}
        {(index || p.text) && (
          <>
            <h2>Browse by topic</h2>
            <Topics />
          </>
        )}
      </main>
      <Footer brand={brand} />
    </>
  );
}
