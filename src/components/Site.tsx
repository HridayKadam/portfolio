import { CircledStat } from "@/components/CircledStat";
import { HashScroll } from "@/components/HashScroll";
import { SketchFrame } from "@/components/SketchFrame";
import { TimelineArrow, WorkDiagram } from "@/components/WorkDiagram";
import {
  aim,
  businessDevelopment,
  earlyBuilder,
  education,
  hackClub,
  interests,
  links,
  moonmark,
  press,
  profile,
  projects,
  recognition,
  scoreboard,
  starline,
  timeline,
} from "@/config/content";

export function Site() {
  return (
    <div className="site">
      <HashScroll />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />

      <header className="site-header">
        <a href="#top" className="brand">
          hriday<span>.</span>
        </a>
        <nav aria-label="Primary">
          <a href="#work">work</a>
          <a href="#projects">projects</a>
          <a href="#story">story</a>
          <a href="#press">press</a>
          <a href="#links">links</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <p className="kicker">{profile.tagline}</p>
          <h1>{profile.name}</h1>
          <p className="career">{profile.career}</p>
          <p className="lede">{profile.bio}</p>
          <WorkDiagram />
        </section>

        <section className="block" id="scoreboard">
          <h2>
            scoreboard
            <Underline />
          </h2>
          <div className="scoreboard">
            {scoreboard.map((item, index) => (
              <CircledStat key={item.label} value={item.value} label={item.label} seed={10 + index * 3} />
            ))}
          </div>
        </section>

        <section className="block" id="work">
          <h2>
            Starline
            <Underline />
          </h2>
          <SketchFrame as="article" seed={21} stroke="#f0a04a" hatch className="card card-hot">
            <p className="card-kicker">
              {starline.formerly} · co-founded with {starline.cofounder}
            </p>
            <h3>
              <a href={starline.href} target="_blank" rel="noopener noreferrer">
                {starline.name}
              </a>
            </h3>
            <p>{starline.summary}</p>
            <ul className="chip-list">
              {starline.evolution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mini-scores">
              {starline.numbers.map((item, index) => (
                <CircledStat key={item.label} value={item.value} label={item.label} seed={40 + index * 4} />
              ))}
            </div>
            <ul className="plain-list">
              {starline.experience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="card-link" href={starline.href} target="_blank" rel="noopener noreferrer">
              twitterlaunch.com
            </a>
          </SketchFrame>
        </section>

        <section className="block" id="moonmark">
          <h2>
            Moonmark
            <Underline />
          </h2>
          <SketchFrame as="article" seed={28} stroke="#f0a04a" hatch className="card card-hot">
            <p className="card-kicker">current venture · data infrastructure</p>
            <h3>
              <a href={moonmark.href} target="_blank" rel="noopener noreferrer">
                {moonmark.name}
              </a>
            </h3>
            <p>{moonmark.summary}</p>
            <ul className="chip-list">
              {moonmark.interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="thesis">
              <span>long-term thesis</span>
              {moonmark.thesis}
            </p>
            <a className="card-link" href={moonmark.href} target="_blank" rel="noopener noreferrer">
              moonmark.org
            </a>
          </SketchFrame>
        </section>

        <section className="block" id="projects">
          <h2>
            projects
            <Underline />
          </h2>
          <div className="project-grid">
            {projects.map((project, index) => (
              <SketchFrame key={project.name} as="article" seed={50 + index} className="card project-card">
                <h3>
                  {"href" in project && project.href ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer">
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p>{project.detail}</p>
              </SketchFrame>
            ))}
            <SketchFrame as="article" seed={88} className="card project-card project-card-wide">
              <h3>{earlyBuilder.title}</h3>
              <ul className="plain-list">
                {earlyBuilder.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </SketchFrame>
          </div>
        </section>

        <section className="block" id="hackclub">
          <h2>
            Hack Club Mumbai
            <Underline />
          </h2>
          <SketchFrame as="article" seed={33} className="card">
            <p className="card-kicker">{hackClub.role}</p>
            <h3>
              <a href={hackClub.href} target="_blank" rel="noopener noreferrer">
                {hackClub.title}
              </a>
            </h3>
            <ul className="plain-list">
              {hackClub.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </SketchFrame>
        </section>

        <section className="block" id="recognition">
          <h2>
            fellowships and recognition
            <Underline />
          </h2>
          <div className="project-grid">
            {recognition.map((item, index) => (
              <SketchFrame key={item.title} as="article" seed={90 + index} className="card project-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </SketchFrame>
            ))}
          </div>
        </section>

        <section className="block" id="bizdev">
          <h2>
            business development
            <Underline />
          </h2>
          <SketchFrame as="article" seed={37} className="card">
            <p className="card-kicker">OOH · airport screens</p>
            <ul className="plain-list">
              {businessDevelopment.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </SketchFrame>
        </section>

        <section className="block" id="education">
          <h2>
            education
            <Underline />
          </h2>
          <SketchFrame as="article" seed={39} className="card">
            <ul className="plain-list">
              {education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </SketchFrame>
        </section>

        <section className="block" id="interests">
          <h2>
            interests
            <Underline />
          </h2>
          <ul className="interest-list">
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
          <p className="lede">{aim}</p>
        </section>

        <section className="block" id="story">
          <h2>
            timeline
            <Underline />
          </h2>
          <ol className="timeline">
            {timeline.map((item, index) => (
              <li key={item.stage}>
                <SketchFrame seed={120 + index} className="card timeline-card">
                  <p className="card-kicker">{String(index + 1).padStart(2, "0")}</p>
                  <h3>{item.stage}</h3>
                  <p>{item.detail}</p>
                </SketchFrame>
                {index < timeline.length - 1 ? <TimelineArrow /> : null}
              </li>
            ))}
          </ol>
        </section>

        <section className="block" id="press">
          <h2>
            press
            <Underline />
          </h2>
          <p className="lede">
            All Aug 8, 2026. The same viral X post, covered by three outlets.
          </p>
          <div className="press-list">
            {press.map((item, index) => (
              <SketchFrame key={item.outlet} as="article" seed={140 + index} className="card">
                <p className="card-kicker">
                  {item.outlet} · {item.date}
                </p>
                <h3>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                </h3>
                {"byline" in item ? <p>{item.byline}</p> : null}
              </SketchFrame>
            ))}
          </div>
        </section>

        <section className="block contact" id="links">
          <h2>
            links
            <Underline />
          </h2>
          <ul className="contact-list">
            {links.map((link) => (
              <li key={link.id}>
                <SketchFrame seed={link.id === "email" ? 61 : link.id === "x" ? 63 : link.id === "github" ? 67 : 69} className="contact-card">
                  <a
                    href={link.href}
                    target={link.id === "email" ? undefined : "_blank"}
                    rel={link.id === "email" ? undefined : "noopener noreferrer"}
                  >
                    <span className="contact-label">{link.label}</span>
                    <span className="contact-detail">{link.detail}</span>
                  </a>
                </SketchFrame>
              </li>
            ))}
          </ul>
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
