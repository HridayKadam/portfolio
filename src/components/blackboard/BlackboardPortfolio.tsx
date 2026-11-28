"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { collaborations, community, contact, products, profile, ventures } from "@/config/content";
import { Chalkboard } from "./Chalkboard";
import type { Tool } from "./elements";

type Footnote = {
  n: number;
  glyph: string;
  tint: string;
  name: string;
  detail: string;
};

const footnotes: Footnote[] = [
  { n: 1, glyph: "R", tint: "#f4a3c0", name: "Redlify", detail: "an AEO agency, co-founded" },
  { n: 2, glyph: "M", tint: "#8ccbf2", name: "Mockcrack", detail: "AI exam prep, 85+ users" },
  { n: 3, glyph: "X", tint: "#f1efe6", name: "X Launch Agency", detail: "millions of organic impressions" },
  { n: 4, glyph: "H", tint: "#f6ad6a", name: "Hack Club Mumbai", detail: "getting people into building" },
  { n: 5, glyph: "A", tint: "#9be3a5", name: "MIT App Inventor", detail: "50+ apps, where it started" },
];

function Glyph({ letter, tint }: { letter: string; tint: string }) {
  return (
    <span className="glyph" style={{ color: tint, borderColor: `${tint}55` }} aria-hidden="true">
      {letter}
    </span>
  );
}

type RowItem = { id: string; name: string; meta: string; description: string; href?: string };

function Section({ label, items }: { label: string; items: RowItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="mt-14">
      <h2 className="mono-label mb-4">{label}</h2>
      <ul>
        {items.map((item) => {
          const isOpen = open === item.id;
          return (
            <li key={item.id} className="row">
              <button
                type="button"
                className="row-head"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : item.id)}
              >
                <span className="row-name">{item.name}</span>
                <span className="row-meta">{item.meta}</span>
              </button>
              {isOpen ? (
                <p className="row-body">
                  {item.description}
                  {item.href ? (
                    <>
                      {" "}
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        visit
                      </a>
                    </>
                  ) : null}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Ref({
  n,
  active,
  onHover,
  children,
}: {
  n: number;
  active: number | null;
  onHover: (n: number | null) => void;
  children: ReactNode;
}) {
  const note = footnotes[n - 1];
  return (
    <a
      href={`#note-${n}`}
      className="ref"
      data-active={active === n}
      onMouseEnter={() => onHover(n)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(n)}
      onBlur={() => onHover(null)}
    >
      <Glyph letter={note.glyph} tint={note.tint} />
      <span className="ref-text">{children}</span>
      <sup>{n}</sup>
    </a>
  );
}

export function BlackboardPortfolio({ chalkFont }: { chalkFont: string }) {
  const [tool, setTool] = useState<Tool>("hand");
  const [activeNote, setActiveNote] = useState<number | null>(null);
  const x = contact.links.find((l) => l.id === "x");
  const otherLinks = contact.links.filter((l) => l.id !== "x");

  return (
    <div className="board">
      <div className="board-surface" aria-hidden="true" />

      <main className="board-content mx-auto w-full max-w-[29rem] px-6 pb-48 pt-20 sm:pt-24">
        <header className="flex items-start justify-between">
          <div>
            <h1 className="text-[15px] font-medium text-chalk">{profile.name}</h1>
            <p className="text-[15px] text-chalk-dim">{profile.tagline.replace(/\.$/, "")}</p>
          </div>
          <button
            type="button"
            className="chalk-dot"
            data-active={tool !== "hand"}
            onClick={() => setTool(tool === "hand" ? "chalk" : "hand")}
            title={tool === "hand" ? "Pick up the chalk" : "Put the chalk down"}
            aria-label={tool === "hand" ? "Pick up the chalk" : "Put the chalk down"}
          />
        </header>

        <div className="hero mt-20 text-[15px] text-chalk">
          <p>
            I build things I genuinely enjoy:{" "}
            <Ref n={1} active={activeNote} onHover={setActiveNote}>
              startups
            </Ref>
            ,{" "}
            <Ref n={2} active={activeNote} onHover={setActiveNote}>
              products
            </Ref>
          </p>
          <p>
            and{" "}
            <Ref n={3} active={activeNote} onHover={setActiveNote}>
              launches
            </Ref>{" "}
            people actually notice.
          </p>
          <p className="mt-4">
            Working ridiculously hard, alongside{" "}
            <Ref n={4} active={activeNote} onHover={setActiveNote}>
              builders
            </Ref>
            ,
          </p>
          <p>
            ever since my very{" "}
            <Ref n={5} active={activeNote} onHover={setActiveNote}>
              first app
            </Ref>
            .
          </p>
        </div>

        <ol className="footnotes mt-6 border-t pt-4">
          {footnotes.map((f) => (
            <li
              key={f.n}
              id={`note-${f.n}`}
              data-active={activeNote === f.n}
              onMouseEnter={() => setActiveNote(f.n)}
              onMouseLeave={() => setActiveNote(null)}
            >
              <span className="footnote-n">{f.n}</span>
              <Glyph letter={f.glyph} tint={f.tint} />
              <span className="text-chalk">{f.name}</span>
              <span className="text-chalk-dim">{f.detail}</span>
            </li>
          ))}
        </ol>

        <p className="mono-label mt-10 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>Young Asians Fellow ’25</span>
          {x ? (
            <>
              <span aria-hidden="true">·</span>
              <a href={x.href} target="_blank" rel="noopener noreferrer" className="mono-link">
                X
              </a>
            </>
          ) : null}
          {otherLinks.map((l) => (
            <span key={l.id} className="contents">
              <span aria-hidden="true">·</span>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="mono-link">
                {l.label}
              </a>
            </span>
          ))}
        </p>

        <Section
          label="Ventures"
          items={ventures.map((v) => ({ id: v.id, name: v.name, meta: v.role, description: v.description, href: v.website }))}
        />
        <Section
          label="Products"
          items={products.map((p) => ({
            id: p.id,
            name: p.name,
            meta: p.stat ?? p.tags?.join(" · ") ?? p.role,
            description: p.description,
            href: p.website,
          }))}
        />
        <Section
          label="Collaborations"
          items={collaborations.map((c) => ({
            id: c.id,
            name: c.name,
            meta: c.website ? new URL(c.website).hostname : "collab",
            description: c.description,
            href: c.website,
          }))}
        />
        <Section
          label="Community"
          items={community.map((c) => ({ id: c.id, name: c.title, meta: c.subtitle, description: c.description }))}
        />

        <footer className="mt-16 text-[13px] text-chalk-dim">
          <p>{contact.message}</p>
          <p className="mt-1">Anything you draw here stays on this board, in your browser.</p>
        </footer>
      </main>

      <Chalkboard tool={tool} onToolChange={setTool} chalkFont={chalkFont} />
    </div>
  );
}
