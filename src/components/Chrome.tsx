"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { changelog, sections } from "@/data/work";
import { asset } from "@/lib";
import { IconBell, IconGitHub, IconInstagram, IconLinkedIn, IconMoon, IconSearch, IconSun } from "./icons";

const CHANGELOG_VERSION = "2026-12-a";

function ottawaTime() {
  const d = new Date();
  const t = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(d);
  const z =
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Toronto", timeZoneName: "short" })
      .formatToParts(d)
      .find((p) => p.type === "timeZoneName")?.value ?? "ET";
  return `${t} ${z}`;
}

/** Keep keyboard focus inside an open dialog. */
function trapTab(e: React.KeyboardEvent, root: HTMLElement | null) {
  if (e.key !== "Tab" || !root) return;
  const f = Array.from(
    root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0];
  const last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

type Cmd = { id: string; label: string; group: string; run: () => void; keys?: string };

export default function Chrome() {
  const [time, setTime] = useState("--:--:--");
  const [menu, setMenu] = useState(false);
  const [cmd, setCmd] = useState(false);
  const [news, setNews] = useState(false);
  const [unread, setUnread] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const menuBtn = useRef<HTMLButtonElement>(null);
  const cmdBtn = useRef<HTMLButtonElement>(null);
  const newsBtn = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const cmdRef = useRef<HTMLDivElement>(null);
  const newsRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // live Ottawa clock (UT:: = "you're talking to someone in Ottawa time")
  useEffect(() => {
    setTime(ottawaTime());
    const id = setInterval(() => setTime(ottawaTime()), 1000);
    return () => clearInterval(id);
  }, []);

  // unread "what's new" dot
  useEffect(() => {
    try {
      setUnread(localStorage.getItem("changelog-seen") !== CHANGELOG_VERSION);
    } catch {}
  }, []);

  // current section for the crumb + nav highlight
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const hero = document.getElementById("hero");
    const io2 = new IntersectionObserver(([en]) => en.isIntersecting && setActive(null), {
      rootMargin: "-40% 0px -55% 0px",
    });
    if (hero) io2.observe(hero);
    return () => {
      io.disconnect();
      io2.disconnect();
    };
  }, []);

  const anyOpen = menu || cmd;
  useEffect(() => {
    document.body.classList.toggle("lock", anyOpen);
  }, [anyOpen]);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const toggleTheme = useCallback(() => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {}
    flash(`THEME:: ${isDark ? "DARK" : "LIGHT"}`);
  }, [flash]);

  const go = useCallback((id: string) => {
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    history.replaceState(null, "", `#${id}`);
    // move focus for keyboard and screen reader users
    const h = el.querySelector<HTMLElement>("h2");
    if (h) {
      h.setAttribute("tabindex", "-1");
      h.focus({ preventScroll: true });
    }
  }, []);

  const openNews = useCallback(() => {
    setNews(true);
    setUnread(false);
    try {
      localStorage.setItem("changelog-seen", CHANGELOG_VERSION);
    } catch {}
  }, []);

  const commands: Cmd[] = useMemo(
    () => [
      ...sections.map((s) => ({ id: s.id, label: `${s.n} ${s.label}`, group: "Go to", run: () => go(s.id) })),
      {
        id: "resume",
        label: "Download résumé (PDF)",
        group: "Action",
        run: () => {
          const a = document.createElement("a");
          a.href = asset(profile.resume);
          a.download = "David_Mea_Andjou_Resume.pdf";
          a.click();
        },
      },
      {
        id: "copy",
        label: "Copy email address",
        group: "Action",
        run: () => {
          navigator.clipboard?.writeText(profile.email).then(
            () => flash("COPIED:: " + profile.email),
            () => flash(profile.email),
          );
        },
      },
      { id: "mail", label: "Write an email", group: "Action", run: () => (window.location.href = `mailto:${profile.email}`) },
      {
        id: "demo",
        label: "Watch the Bakan AI demo",
        group: "Open",
        run: () => window.open("https://1drv.ms/v/c/16a2fb5047bc013d/IQCV_PJWcx2LQrY3QHI4cPPIAbWTfoL9gLR_MqM_nhb_TGQ", "_blank", "noopener"),
      },
      { id: "gh", label: "GitHub", group: "Open", run: () => window.open(profile.social.github, "_blank", "noopener") },
      { id: "li", label: "LinkedIn", group: "Open", run: () => window.open(profile.social.linkedin, "_blank", "noopener") },
      { id: "ig", label: "Instagram", group: "Open", run: () => window.open(profile.social.instagram, "_blank", "noopener") },
      { id: "theme", label: "Switch light / dark", group: "Prefs", run: toggleTheme },
      { id: "news", label: "What's new", group: "Prefs", run: openNews },
      { id: "top", label: "Back to top", group: "Go to", run: () => go("top") },
    ],
    [go, flash, toggleTheme, openNews],
  );

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return commands;
    return commands.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(t));
  }, [q, commands]);

  useEffect(() => setSel(0), [q]);

  const openCmd = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement;
    setQ("");
    setNews(false);
    setMenu(false);
    setCmd(true);
  }, []);
  const closeCmd = useCallback(() => {
    setCmd(false);
    lastFocus.current?.focus?.();
  }, []);

  // ⌘K / Ctrl+K, "/" and Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement)?.tagName ?? "");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        cmd ? closeCmd() : openCmd();
      } else if (e.key === "/" && !typing && !cmd) {
        e.preventDefault();
        openCmd();
      } else if (e.key === "Escape") {
        if (cmd) closeCmd();
        if (menu) {
          setMenu(false);
          menuBtn.current?.focus();
        }
        if (news) {
          setNews(false);
          newsBtn.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cmd, menu, news, openCmd, closeCmd]);

  useEffect(() => {
    if (cmd) inputRef.current?.focus();
  }, [cmd]);
  useEffect(() => {
    if (menu) menuRef.current?.querySelector<HTMLElement>("a")?.focus();
  }, [menu]);
  useEffect(() => {
    if (!news) return;
    newsRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!newsRef.current?.contains(t) && !newsBtn.current?.contains(t)) setNews(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [news]);

  const runCmd = (c?: Cmd) => {
    if (!c) return;
    setCmd(false);
    // let the dialog unmount before scrolling / focusing
    window.setTimeout(c.run, 10);
  };

  const onCmdKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runCmd(filtered[sel]);
    } else trapTab(e, cmdRef.current);
  };

  useEffect(() => {
    cmdRef.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const crumb = sections.find((s) => s.id === active);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="chrome">
        <div className="hud pad" aria-hidden="true">
          <span className="grp">
            <span>
              <span className="k">UT::</span> <b suppressHydrationWarning>{time}</b>
            </span>
            <span className="wide">
              <span className="k">LOC::</span> Ottawa, ON
            </span>
            <span className="wide">
              <span className="k">NOW::</span> Building Bakan AI
            </span>
          </span>
          <span className="grp">
            <span className="wide">
              <span className="k">LANG::</span> EN / FR
            </span>
            <span>
              <span className="pulse" />
              <span className="k">OPEN TO::</span> <b>Summer 2027</b>
            </span>
          </span>
        </div>
        <div className="bar pad">
          <a className="logo" href="#top" aria-label={`${profile.name}, back to top`}>
            <span aria-hidden="true">DMA</span>
            <span className="crumb" aria-hidden="true">
              :: {crumb ? `${crumb.n} ${crumb.label}` : "Portfolio"}
            </span>
          </a>
          <nav className="nav" aria-label="Primary">
            {sections
              .filter((s) => ["about", "work", "experience", "contact"].includes(s.id))
              .map((s) => (
                <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
                  <span className="roll" data-t={s.label}>
                    <span>{s.label}</span>
                  </span>
                </a>
              ))}
          </nav>
          <div className="tools">
            <button
              ref={cmdBtn}
              type="button"
              className="icon-btn cmd"
              onClick={openCmd}
              aria-label="Open command menu"
              aria-keyshortcuts="Meta+K Control+K"
              aria-haspopup="dialog"
            >
              <IconSearch />
              <span className="kbd" aria-hidden="true">
                ⌘K
              </span>
            </button>
            <button
              ref={newsBtn}
              type="button"
              className="icon-btn"
              onClick={() => (news ? setNews(false) : openNews())}
              aria-label="What's new"
              aria-haspopup="dialog"
              aria-expanded={news}
              aria-controls="whats-new"
            >
              <IconBell />
              {unread && <span className="dot" aria-hidden="true" />}
            </button>
            <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Switch light or dark theme">
              <IconSun className="hidden dark:block" />
              <IconMoon className="block dark:hidden" />
            </button>
            <button
              ref={menuBtn}
              type="button"
              className="menu-btn"
              onClick={() => {
                setNews(false);
                setMenu(true);
              }}
              aria-haspopup="dialog"
              aria-expanded={menu}
              aria-controls="index-menu"
              aria-label="Open section index"
            >
              <i aria-hidden="true" />
              <span className="lb">Index</span>
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div
          id="index-menu"
          ref={menuRef}
          className="overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Section index"
          onKeyDown={(e) => trapTab(e, menuRef.current)}
        >
          <div className="ov-top">
            <span>
              <span className="sep">■</span> Index :: {profile.name}
            </span>
            <button
              type="button"
              className="btn sm"
              onClick={() => {
                setMenu(false);
                menuBtn.current?.focus();
              }}
            >
              Close
            </button>
          </div>
          <nav aria-label="Sections">
            <ol className="ov-list">
              {sections.map((s, i) => (
                <li key={s.id} style={{ ["--i" as string]: i }}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setMenu(false);
                      window.setTimeout(() => go(s.id), 10);
                    }}
                  >
                    <span className="n">{s.n}</span>
                    <span className="t">{s.label}</span>
                    <span className="a" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="ov-foot">
            <a className="btn sm" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <span className="cta-row">
              <a className="btn sm" href={profile.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
                <IconGitHub />
              </a>
              <a className="btn sm" href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
                <IconLinkedIn />
              </a>
              <a className="btn sm" href={profile.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)">
                <IconInstagram />
              </a>
            </span>
          </div>
        </div>
      )}

      {cmd && (
        <div className="scrim" onPointerDown={(e) => e.target === e.currentTarget && closeCmd()}>
          <div ref={cmdRef} className="cmdk" role="dialog" aria-modal="true" aria-label="Command menu" onKeyDown={onCmdKey}>
            <div className="cmdk-in">
              <span aria-hidden="true">::</span>
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Type a command or a section…"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-activedescendant={filtered[sel] ? `cmd-${filtered[sel].id}` : undefined}
                aria-autocomplete="list"
                aria-label="Search commands"
              />
              <button type="button" className="btn sm" onClick={closeCmd}>
                Esc
              </button>
            </div>
            {filtered.length ? (
              <ul id="cmd-list" role="listbox" aria-label="Commands">
                {filtered.map((c, i) => (
                  <li
                    key={c.id}
                    id={`cmd-${c.id}`}
                    data-i={i}
                    role="option"
                    aria-selected={i === sel}
                    onPointerMove={() => setSel(i)}
                    onClick={() => runCmd(c)}
                  >
                    <span>{c.label}</span>
                    <span className="g">{c.group}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty">Nothing for “{q}”. Try “work”, “email” or “theme”.</p>
            )}
            <div className="hint" aria-hidden="true">
              <span>↑↓ MOVE</span>
              <span>↵ RUN</span>
              <span>ESC CLOSE</span>
            </div>
          </div>
        </div>
      )}

      {news && (
        <div
          id="whats-new"
          ref={newsRef}
          className="notif"
          role="dialog"
          aria-label="What's new"
          onKeyDown={(e) => trapTab(e, newsRef.current)}
        >
          <div className="hd">
            <span>What&apos;s new :: ship log</span>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close what's new"
              onClick={() => {
                setNews(false);
                newsBtn.current?.focus();
              }}
            >
              ✕
            </button>
          </div>
          <ol>
            {changelog.map((c, i) => (
              <li key={i}>
                <span className="dt">{c.date}</span>
                <span>
                  <span className="tg">{c.tag}::</span> {c.text}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div aria-live="polite" className="sr-only">
        {toast}
      </div>
      {toast && (
        <div className="toast" aria-hidden="true">
          {toast}
        </div>
      )}
    </>
  );
}
