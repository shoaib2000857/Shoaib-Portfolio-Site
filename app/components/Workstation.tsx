"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Terminal, X } from "lucide-react";
import { identity, papers } from "../data/site";
import { Pixel } from "./Pixel";

const commands = ["whoami", "projects", "papers", "contact", "cat", "clear", "exit"] as const;
function Answer({ command }: { command: string }) {
  switch (command.toLowerCase()) {
    case "help":
      return <>Try {commands.join(", ")}.</>;
    case "about":
    case "whoami":
      return (
        <>
          I’m Shoaib, an AI researcher, systems engineer and Arch Linux user.{" "}
          <Link href="/about">More about me ↗</Link>
        </>
      );
    case "neofetch":
      return (
        <>
          <Pixel name="visitor" /> shoaib@portfolio
          <br />
          OS · Arch Linux
          <br />
          Location · {identity.location}
          <br />
          Interests · AI, space, books & Star Wars
        </>
      );
    case "ls":
    case "projects":
      return (
        <>
          <Link href="/projects/tattvadrishti">TattvaDrishti</Link> ·{" "}
          <Link href="/projects/rakshak">Rakshak</Link> ·{" "}
          <Link href="/projects/niryukti">Niryukti</Link>
          <br />
          <Link href="/projects">Browse all projects →</Link>
        </>
      );
    case "papers":
    case "research":
      return (
        <>
          {papers.map((paper) => (
            <div key={paper.number}>
              <a href={paper.href}>{paper.shortTitle} ↗</a>
            </div>
          ))}
        </>
      );
    case "contact":
      return <a href={`mailto:${identity.email}`}>{identity.email}</a>;
    case "cat":
      return (
        <pre>{` /\\_/\\
( -.- ) zZ
 > ^ <`}</pre>
      );
    default:
      return <>Unknown command. Try “help” for a list.</>;
  }
}

export function Workstation() {
  const modal = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [history, setHistory] = useState<string[]>([]);
  function run(command: string) {
    if (command.toLowerCase() === "exit") {
      modal.current?.close();
      return;
    }
    if (command)
      setHistory((old) => (command.toLowerCase() === "clear" ? [] : [...old.slice(-30), command]));
    if (input.current) {
      input.current.value = "";
      if (!window.matchMedia("(pointer: coarse)").matches) input.current.focus();
    }
    requestAnimationFrame(() => {
      const output = input.current?.closest(".term-output");
      if (output) output.scrollTop = output.scrollHeight;
    });
  }

  return (
    <div className="workstation">
      <button
        className="machine"
        type="button"
        aria-label="Open Shoaib’s interactive terminal"
        aria-haspopup="dialog"
        onClick={() => {
          modal.current?.showModal();
          if (!window.matchMedia("(pointer: coarse)").matches) input.current?.focus();
        }}
      >
        <Image
          src="/images/workstation.webp"
          alt="Pixel art of a sleeping cat on a smiling computer beside a mug and books"
          priority
          unoptimized
          width={1402}
          height={1122}
        />
        <span className="snooze" aria-hidden="true">
          z<span>z</span>
          <span>Z</span>
        </span>
        <span className="screen" aria-hidden="true">
          &gt;_
        </span>
        <span className="machine-hint" aria-hidden="true">
          click me
          <svg width="54" height="34" viewBox="0 0 54 34" fill="none">
            <path
              d="M2 2C4 24 30 31 51 18M40 15L51 18L46 29"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
      <dialog
        ref={modal}
        aria-labelledby="terminal-title"
        className="terminal"
        onClick={(e) => {
          if (e.target === modal.current) modal.current?.close();
        }}
      >
        <div className="term-head">
          <Terminal size={18} />
          <strong id="terminal-title">shoaib@portfolio: ~</strong>
          <button onClick={() => modal.current?.close()} aria-label="Close terminal">
            <X size={20} />
          </button>
        </div>
        <div
          className="term-output"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) modal.current?.close();
          }}
        >
          <p>Welcome to my corner of the internet.</p>
          <p>Type a command or choose one below. Try “neofetch” for a surprise.</p>
          <div aria-live="polite">
            {history.map((command, i) => (
              <div className="answer" key={i}>
                <b>$ {command}</b>
                <div>
                  <Answer command={command} />
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(input.current?.value.trim() || "");
            }}
          >
            <label htmlFor="command">$</label>
            <input
              id="command"
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              ref={input}
              maxLength={100}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp" && history.length) {
                  e.preventDefault();
                  e.currentTarget.value = history[history.length - 1];
                }
              }}
            />
          </form>
        </div>
        <div className="term-commands">
          {commands.map((cmd) => (
            <button key={cmd} onClick={() => run(cmd)}>
              {cmd}
            </button>
          ))}
        </div>
      </dialog>
    </div>
  );
}
