import Image from "next/image";
import { HashScroll } from "@/components/HashScroll";
import {
  beyondWork,
  blogs,
  blogsEmpty,
  collaboratorNote,
  collaborators,
  communities,
  experiments,
  experimentsNote,
  links,
  press,
  pressIntro,
  profile,
  projects,
  publicNotes,
  reads,
  readsEmpty,
  scoreboard,
  sideQuests,
  ventures,
} from "@/config/content";

export function Site() {
  return (
    <div className="site">
      <HashScroll />
      <a className="skip-link" href="#main">
        skip to content
      </a>

      <header className="site-header">
        <a href="#top" className="brand">
          hriday<span>.</span>
        </a>
        <nav aria-label="Primary">
          <a href="#done">done</a>
          <a href="#currently">currently</a>
          <a href="#built">built</a>
          <a href="#press">press</a>
          <a href="#blogs">blogs</a>
          <a href="#reads">reads</a>
          <a href="#links">links</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <p className="kicker">{profile.tagline}</p>
          <h1>{profile.name}</h1>
          <p className="lede">{profile.bio}</p>
          <p className="now-line">
            currently building{" "}
            <a href="https://www.twitterlaunch.com/" target="_blank" rel="noopener noreferrer">
              starline
            </a>{" "}
            (
            <a href="https://www.twitterlaunch.com/" target="_blank" rel="noopener noreferrer">
              twitterlaunch.com
            </a>
            ) and exploring the intersection of AI, technology, distribution, and consumer products.
          </p>
          <p className="place">{profile.place}</p>
          <SocialRow />
        </section>

        <section className="block" id="done">
          <h2>
            a few things i&apos;ve done
            <Underline />
          </h2>
          <div className="scoreboard">
            {scoreboard.map((item) => (
              <article key={item.label} className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="currently">
          <h2>
            currently
            <Underline />
          </h2>
          <div className="venture-grid">
            {ventures.map((venture) => (
              <article key={venture.id} className="venture-card">
                <Logo
                  src={venture.logo}
                  alt=""
                  invert={"invert" in venture && Boolean(venture.invert)}
                  screen={"screen" in venture && Boolean(venture.screen)}
                />
                <h3>
                  <a href={venture.href} target="_blank" rel="noopener noreferrer">
                    {venture.name}
                  </a>
                </h3>
                <a className="site-link" href={venture.href} target="_blank" rel="noopener noreferrer">
                  {venture.site}
                </a>
                <p>{venture.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="collabs">
          <h2>
            previously collaborated with
            <Underline />
          </h2>
          <div className="logo-grid">
            {collaborators.map((item) => {
              const inner = item.logo ? (
                <Logo src={item.logo} alt="" screen={"screen" in item && Boolean(item.screen)} />
              ) : (
                <span className="wordmark">{item.name}</span>
              );
              return item.href ? (
                <a
                  key={item.name}
                  className="glass-btn logo-chip"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                >
                  {inner}
                </a>
              ) : (
                <div key={item.name} className="glass-btn logo-chip" aria-label={item.name}>
                  {inner}
                </div>
              );
            })}
          </div>
          <p className="lede">{collaboratorNote}</p>
        </section>

        <section className="block" id="built">
          <h2>
            things i&apos;ve built
            <Underline />
          </h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.name} className="project-card">
                <h3>{project.name}</h3>
                <p>{project.detail}</p>
              </article>
            ))}
          </div>
          <ul className="experiment-list">
            {experiments.map((item) => (
              <li key={item.name} className="experiment-chip">
                <strong>{item.name}</strong>
                <span>({item.note})</span>
              </li>
            ))}
          </ul>
          <p className="lede">{experimentsNote}</p>
        </section>

        <section className="block" id="communities">
          <h2>
            communities & fellowships
            <Underline />
          </h2>
          <div className="project-grid">
            {communities.map((item) => (
              <article key={item.name} className="community-card">
                {item.logo ? (
                  <Logo
                    src={item.logo}
                    alt=""
                    invert={"invert" in item && Boolean(item.invert)}
                    screen={"screen" in item && Boolean(item.screen)}
                  />
                ) : (
                  <span className="logo wordmark-tile" aria-hidden="true">
                    ya
                  </span>
                )}
                <h3>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.name}
                  </a>
                </h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="press">
          <h2>
            press & media
            <Underline />
          </h2>
          <p className="lede">{pressIntro}</p>
          <div className="press-list">
            {press.map((item) => (
              <article key={item.outlet} className="press-card">
                <Logo src={item.logo} alt={item.outlet} />
                <div>
                  <p className="card-kicker">{item.date}</p>
                  <h3>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.title}
                    </a>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ReadingList id="blogs" title="blogs" items={blogs} empty={blogsEmpty} />
        <ReadingList id="reads" title="reads" items={reads} empty={readsEmpty} />

        <section className="block" id="quests">
          <h2>
            side quests
            <Underline />
          </h2>
          <article className="plain-block">
            <h3>{sideQuests.name}</h3>
            <p>{sideQuests.detail}</p>
            <p>{sideQuests.projects}</p>
            <p>{sideQuests.interests}</p>
          </article>
        </section>

        <section className="block" id="beyond">
          <h2>
            beyond work
            <Underline />
          </h2>
          <article className="plain-block">
            <p>{beyondWork}</p>
          </article>
        </section>

        <section className="block" id="notes">
          <h2>
            also, from the public web
            <Underline />
          </h2>
          <div className="notes-list">
            {publicNotes.map((note) => (
              <article key={note.text} className="note">
                <p>{note.text}</p>
                <p className="note-sources">
                  {note.sources.map((source) => (
                    <a
                      key={source.href}
                      className="site-link"
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {source.label}
                    </a>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="block contact" id="links">
          <h2>
            find me elsewhere
            <Underline />
          </h2>
          <ul className="contact-list">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  className="glass-btn contact-card"
                  href={link.href}
                  target={link.id === "email" ? undefined : "_blank"}
                  rel={link.id === "email" ? undefined : "noopener noreferrer"}
                  aria-label={link.logo ? link.label : undefined}
                >
                  {link.logo ? (
                    <Logo src={link.logo} alt="" invert={"invert" in link && Boolean(link.invert)} />
                  ) : (
                    <span className="contact-detail">{link.detail}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <p className="reach">
            reach out:{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          {profile.name} · {profile.tagline}
        </p>
      </footer>
    </div>
  );
}

function ReadingList({
  id,
  title,
  items,
  empty,
}: {
  id: string;
  title: string;
  items: readonly { title: string; href: string; note?: string }[];
  empty: string;
}) {
  return (
    <section className="block" id={id}>
      <h2>
        {title}
        <Underline />
      </h2>
      {items.length === 0 ? (
        <p className="lede empty-note">{empty}</p>
      ) : (
        <div className="notes-list">
          {items.map((item) => (
            <article key={item.href} className="note">
              <h3>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
              </h3>
              {item.note ? <p>{item.note}</p> : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function SocialRow() {
  return (
    <ul className="social-row">
      {links
        .filter((link) => link.id !== "email")
        .map((link) => (
          <li key={link.id}>
            <a className="glass-btn" href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
              {link.logo ? <Logo src={link.logo} alt="" invert={"invert" in link && Boolean(link.invert)} /> : null}
            </a>
          </li>
        ))}
      <li>
        <a className="glass-btn glass-btn-label" href={`mailto:${profile.email}`}>
          email
        </a>
      </li>
    </ul>
  );
}

function Logo({
  src,
  alt,
  invert = false,
  screen = false,
}: {
  src: string;
  alt: string;
  invert?: boolean;
  screen?: boolean;
}) {
  const className = ["logo", invert ? "logo-invert" : "", screen ? "logo-screen" : ""].filter(Boolean).join(" ");
  return <Image className={className} src={src} alt={alt} width={40} height={40} unoptimized />;
}

function Underline() {
  return (
    <svg className="underline" viewBox="0 0 220 12" aria-hidden="true">
      <path
        d="M3 8 C 28 3, 52 10, 78 6 S 130 3, 158 8 S 196 10, 216 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
