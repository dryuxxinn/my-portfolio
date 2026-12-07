"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  executeTerminalCommand,
  getWelcomeEntries,
  TERMINAL_COMMANDS,
} from "@/modules/terminal/commands";
import type {
  TerminalContextData,
  TerminalEntry,
} from "@/modules/terminal/types";

const QUICK_COMMANDS = [
  "neofetch",
  "whoami",
  "ls projects",
  "cat skills",
  "cat tools",
  "contact",
  "cv",
  "help",
];

export default function TerminalOverlay({
  data,
}: {
  data: TerminalContextData;
}) {
  const router = useRouter();
  const promptHost = data.profile.terminal_prompt?.trim() || "bergas@sec-lab";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>(() =>
    getWelcomeEntries(data)
  );
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const outputRef = useRef<HTMLDivElement | null>(null);

  // Global shortcut: Ctrl+K or Cmd+K to toggle, Esc to close
  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries, open]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const effect = executeTerminalCommand(trimmed, data);

    if (trimmed) {
      setHistory((prev) => [trimmed, ...prev.slice(0, 30)]);
      setHistoryIndex(-1);
    }

    if (effect.clear) {
      setEntries(getWelcomeEntries(data));
    } else if (effect.entries.length > 0) {
      setEntries((prev) => [...prev, ...effect.entries]);
    }

    if (effect.openExternalUrl) {
      window.open(effect.openExternalUrl, "_blank", "noopener,noreferrer");
    }

    if (effect.navigateTo) {
      router.push(effect.navigateTo);
    }

    if (effect.close) {
      setOpen(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;

      if (val.startsWith("open ")) {
        const partial = val.slice(5);
        const slugMatch = data.projects.find((p) =>
          p.slug.toLowerCase().startsWith(partial)
        );
        if (slugMatch) {
          setInput(`open ${slugMatch.slug}`);
        }
        return;
      }

      const cmdMatch = TERMINAL_COMMANDS.find((c) => c.startsWith(val));
      if (cmdMatch) {
        setInput(cmdMatch);
      }
    }
  };

  return (
    <>
      <button
        type="button"
        className="term-trigger"
        onClick={() => setOpen(true)}
        aria-label="Open interactive terminal"
        title="Buka Terminal Interaktif (Ctrl + K)"
      >
        <i className="bi bi-terminal"></i>
        <span>Terminal</span>
        <kbd>Ctrl K</kbd>
      </button>

      {open && (
        <div
          className="term-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="term-window" role="dialog" aria-label="Interactive Terminal">
            <div className="term-header">
              <div className="term-dots">
                <button
                  type="button"
                  className="term-dot term-dot-red"
                  onClick={() => setOpen(false)}
                  aria-label="Close terminal"
                />
                <span className="term-dot term-dot-yellow" />
                <span className="term-dot term-dot-green" />
              </div>
              <div className="term-title">
                <i className="bi bi-terminal-fill me-2"></i>
                {promptHost}: ~
              </div>
              <button
                type="button"
                className="term-close-btn"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="term-quickbar">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className="term-chip"
                  onClick={() => {
                    runCommand(cmd);
                    inputRef.current?.focus();
                  }}
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div
              className="term-body"
              ref={outputRef}
              data-lenis-prevent
              onClick={() => inputRef.current?.focus()}
            >
              {entries.map((item) => (
                <div key={item.id} className={`term-line term-line-${item.kind}`}>
                  {item.kind === "command" ? (
                    <>
                      <span className="term-prompt">{promptHost}:~$</span>{" "}
                      <span>{item.text}</span>
                    </>
                  ) : (
                    <pre className="term-pre">{item.text}</pre>
                  )}
                </div>
              ))}

              <form onSubmit={handleSubmit} className="term-input-row">
                <span className="term-prompt">{promptHost}:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  className="term-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="ketik perintah (mis. neofetch, ls projects, help)..."
                  autoComplete="off"
                  spellCheck={false}
                />
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
