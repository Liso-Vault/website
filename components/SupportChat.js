import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SITE } from "../lib/siteConfig";

const STORAGE_KEY = "liso-help-chat-v1";
const MAX_CHARS = 1000;
const MAX_STORED = 30;
const MAX_SENT = 8;

const STARTERS = [
  "How do I restore with my recovery phrase?",
  "How does free Cloudflare self-hosting work?",
  "Free vs Premium vs Lifetime vs Families?",
  "How do AI agents use liso mcp safely?",
];

function detectSensitiveSecret(text) {
  if (/\b(?:ls1|la1)[a-zA-Z0-9_-]{12,}\b/.test(text)) {
    return "This looks like a Liso session key (ls1...) or agent token (la1...). Never paste keys or tokens into support chat — remove it before sending.";
  }
  if (/-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/.test(text)) {
    return "This looks like a private key. Never share private keys in support chat.";
  }
  const words = text.trim().split(/\s+/);
  if (words.length === 12 || words.length === 24) {
    const allPlainLower = words.every((w) => /^[a-z]{3,8}$/.test(w));
    if (allPlainLower) {
      return "This looks like a 12- or 24-word recovery phrase. Never share your recovery phrase with anyone, including Liso Help.";
    }
  }
  return null;
}

function loadMessages() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(-MAX_STORED) : [];
  } catch {
    return [];
  }
}

function saveMessages(list) {
  try {
    if (!list.length) {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(-MAX_STORED)));
    }
  } catch {
    // Private browsing or disabled storage: chat still works in memory
  }
}

/**
 * Safe inline markdown renderer (zero dangerouslySetInnerHTML):
 * supports **bold**, `code`, and markdown/raw https:// or mailto: links.
 */
function renderInline(text, keyPrefix) {
  const tokens = [];
  const pattern =
    /(\*\*[^*\n]+\*\*|`[^`\n]+`|\[[^\]]+\]\((?:https?:\/\/|mailto:|\/)[^)\s]+\)|https:\/\/[^\s<>()]+|mailto:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|[a-zA-Z0-9._%+-]+@lisovault\.com)/g;
  let last = 0;
  let match;
  let idx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      tokens.push(text.slice(last, match.index));
    }
    const raw = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (raw.startsWith("**") && raw.endsWith("**")) {
      tokens.push(
        <strong key={key} className="font-semibold text-[#141414] dark:text-white">
          {raw.slice(2, -2)}
        </strong>,
      );
    } else if (raw.startsWith("`") && raw.endsWith("`")) {
      tokens.push(
        <code
          key={key}
          className="font-mono text-[0.85em] px-1.5 py-0.5 rounded bg-black/[0.06] dark:bg-white/[0.1] text-[#141414] dark:text-[#E8F5EE]"
        >
          {raw.slice(1, -1)}
        </code>,
      );
    } else if (raw.startsWith("[")) {
      const m = raw.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const label = m[1];
        const href = m[2];
        const external = href.startsWith("http://") || href.startsWith("https://");
        tokens.push(
          <a
            key={key}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="text-[#00A465] dark:text-[#02F297] underline underline-offset-2 hover:opacity-80"
          >
            {label}
          </a>,
        );
      } else {
        tokens.push(raw);
      }
    } else if (raw.startsWith("https://")) {
      const clean = raw.replace(/[.,;!?]+$/, "");
      const trailing = raw.slice(clean.length);
      tokens.push(
        <a
          key={key}
          href={clean}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#00A465] dark:text-[#02F297] underline underline-offset-2 break-all hover:opacity-80"
        >
          {clean.replace(/^https:\/\//, "")}
        </a>,
      );
      if (trailing) tokens.push(trailing);
    } else if (raw.startsWith("mailto:") || raw.endsWith("@lisovault.com")) {
      const addr = raw.replace(/^mailto:/, "");
      tokens.push(
        <a
          key={key}
          href={`mailto:${addr}`}
          className="text-[#00A465] dark:text-[#02F297] underline underline-offset-2 hover:opacity-80"
        >
          {addr}
        </a>,
      );
    } else {
      tokens.push(raw);
    }
    last = match.index + raw.length;
  }

  if (last < text.length) {
    tokens.push(text.slice(last));
  }
  return tokens;
}

function FormattedReply({ text }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <div className="space-y-2.5">
      {blocks.map((block, bIdx) => {
        const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
        const isUnordered = lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l));
        const isOrdered = lines.length > 0 && lines.every((l) => /^\d+[.)]\s+/.test(l));

        if (isUnordered) {
          return (
            <ul key={bIdx} className="list-disc pl-5 space-y-1">
              {lines.map((l, lIdx) => (
                <li key={lIdx}>{renderInline(l.replace(/^[-*•]\s+/, ""), `${bIdx}-u-${lIdx}`)}</li>
              ))}
            </ul>
          );
        }
        if (isOrdered) {
          return (
            <ol key={bIdx} className="list-decimal pl-5 space-y-1">
              {lines.map((l, lIdx) => (
                <li key={lIdx}>{renderInline(l.replace(/^\d+[.)]\s+/, ""), `${bIdx}-o-${lIdx}`)}</li>
              ))}
            </ol>
          );
        }

        return (
          <p key={bIdx} className="whitespace-pre-line">
            {renderInline(block, `${bIdx}-p`)}
          </p>
        );
      })}
    </div>
  );
}

export default function SupportChat({ inline = false, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [warning, setWarning] = useState("");
  const [error, setError] = useState("");
  const [assistantAvailable, setAssistantAvailable] = useState(true);

  const logRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setMessages(loadMessages());
    let active = true;
    fetch("/api/support/config", { credentials: "omit" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && data.assistant === false) {
          setAssistantAvailable(false);
        }
      })
      .catch(() => {
        // Ignore network errors on config check (e.g. local next dev without worker)
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!inline && inputRef.current) {
      inputRef.current.focus();
    }
  }, [inline]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, busy]);

  useEffect(() => {
    if (inline || !onClose) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inline, onClose]);

  const sendQuestion = async (rawText) => {
    const text = rawText.trim();
    if (!text || busy) return;

    const secretWarning = detectSensitiveSecret(text);
    if (secretWarning) {
      setWarning(secretWarning);
      return;
    }

    setWarning("");
    setError("");
    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    saveMessages(nextMessages);
    setInput("");
    setBusy(true);

    try {
      const payload = nextMessages.slice(-MAX_SENT).map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const res = await fetch("/api/support/chat", {
        method: "POST",
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.code === "secret_blocked") {
          setWarning(data.error || "Please remove any recovery phrase or key before sending.");
          setMessages(messages);
          saveMessages(messages);
          return;
        }
        throw new Error(
          data.error ||
            "Liso Help couldn't answer right now. Please try again or email hello@lisovault.com.",
        );
      }

      const replyMsg = {
        role: "assistant",
        content:
          data.reply ||
          "Sorry, I couldn't generate an answer. Please email hello@lisovault.com.",
        sources: Array.isArray(data.sources) ? data.sources : [],
      };
      const updated = [...nextMessages, replyMsg];
      setMessages(updated);
      saveMessages(updated);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Network error. Please try again or email hello@lisovault.com.",
      );
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendQuestion(input);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setWarning("");
    setError("");
    saveMessages([]);
  };

  const containerClass = inline
    ? "rounded-2xl bg-white dark:bg-[#1B1B1B] border border-black/10 dark:border-white/10 shadow-sm overflow-hidden flex flex-col"
    : "fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[420px] max-h-[min(640px,calc(100vh-2rem))] z-50 rounded-2xl bg-white dark:bg-[#1B1B1B] border border-black/15 dark:border-white/15 shadow-2xl overflow-hidden flex flex-col";

  const logHeightClass = inline ? "min-h-[280px] max-h-[460px]" : "min-h-[260px] max-h-[400px]";

  return (
    <section
      role={inline ? "region" : "dialog"}
      aria-modal={!inline ? "false" : undefined}
      aria-label="Liso Help AI Assistant"
      className={containerClass}
    >
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#F7F8F7] dark:bg-[#161616] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/images/liso-icon.png"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 rounded-md shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-[#141414] dark:text-white truncate">
                Liso Help
              </h2>
              <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#00A465]/12 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297]">
                Docs AI
              </span>
            </div>
            <p className="text-[11px] text-[#6B7670] dark:text-[#8E9993] truncate">
              Answers from Liso 2 docs · Session-only, zero tracking
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearChat}
              className="text-xs px-2.5 py-1 rounded-full border border-black/10 dark:border-white/10 text-[#4B5751] dark:text-[#9FA8A3] hover:text-[#141414] dark:hover:text-white transition-colors"
            >
              Clear
            </button>
          )}
          {!inline && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Liso Help"
              className="h-7 w-7 inline-flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 text-[#4B5751] dark:text-[#9FA8A3] hover:text-[#141414] dark:hover:text-white transition-colors"
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Zero-knowledge safety strip */}
      <div className="px-4 py-2 text-[11px] bg-[#00A465]/[0.07] dark:bg-[#02F297]/[0.08] border-b border-black/[0.06] dark:border-white/[0.06] text-[#2F4A3E] dark:text-[#B5D6C7]">
        Zero-knowledge rule: never paste your master password, 24-word recovery phrase, or{" "}
        <code className="font-mono">ls1</code>/<code className="font-mono">la1</code> keys.
      </div>

      {/* Conversation log */}
      <div
        ref={logRef}
        aria-live="polite"
        className={`flex-1 overflow-y-auto px-4 py-4 space-y-3.5 ${logHeightClass}`}
      >
        {!assistantAvailable && (
          <div className="rounded-xl p-3.5 text-xs bg-amber-500/10 border border-amber-500/25 text-amber-900 dark:text-amber-200">
            Liso Help is temporarily offline. You can reach us directly at{" "}
            <a href={`mailto:${SITE.emails.hello}`} className="underline font-mono">
              {SITE.emails.hello}
            </a>{" "}
            or browse the{" "}
            <Link href="/support" className="underline">
              Support guides
            </Link>
            .
          </div>
        )}

        {messages.length === 0 ? (
          <div className="space-y-3">
            <p className="text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
              Ask anything about Liso 2 — recovery phrases, QR pairing, Cloudflare self-hosting,{" "}
              <code className="font-mono text-xs">liso mcp</code>, pricing, or migrating from
              another password manager.
            </p>
            <div className="flex flex-wrap gap-2">
              {STARTERS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={busy || !assistantAvailable}
                  onClick={() => sendQuestion(q)}
                  className="text-left text-xs px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-[#F7F8F7] dark:bg-[#161616] text-[#141414] dark:text-[#E8F5EE] hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={msg.role === "user" ? "flex justify-end" : "flex justify-start"}
            >
              <div
                className={
                  msg.role === "user"
                    ? "max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2.5 text-sm bg-[#00A465] dark:bg-[#02F297] text-white dark:text-[#0C120F] font-medium"
                    : "max-w-[92%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm bg-[#F7F8F7] dark:bg-[#141414] border border-black/[0.08] dark:border-white/[0.08] text-[#27302B] dark:text-[#D7E0DB] leading-relaxed"
                }
              >
                {msg.role === "user" ? (
                  <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                ) : (
                  <>
                    <FormattedReply text={msg.content} />
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap gap-1.5">
                        {msg.sources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-white dark:bg-[#1B1B1B] border border-black/10 dark:border-white/10 text-[#00A465] dark:text-[#02F297] hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors"
                          >
                            <span>{src.title}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))
        )}

        {busy && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs bg-[#F7F8F7] dark:bg-[#141414] border border-black/[0.08] dark:border-white/[0.08] text-[#6B7670] dark:text-[#8E9993]">
              Checking Liso docs…
            </div>
          </div>
        )}

        {warning && (
          <div
            role="alert"
            className="rounded-xl p-3 text-xs bg-amber-500/12 border border-amber-500/30 text-amber-950 dark:text-amber-200 leading-relaxed"
          >
            {warning}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl p-3 text-xs bg-red-500/10 border border-red-500/25 text-red-900 dark:text-red-200 leading-relaxed"
          >
            {error}
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="p-3 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#F7F8F7] dark:bg-[#161616]"
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            maxLength={MAX_CHARS}
            disabled={busy || !assistantAvailable}
            onChange={(e) => {
              setInput(e.target.value);
              if (warning) setWarning("");
            }}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Liso 2…"
            aria-label="Ask Liso Help a question"
            className="flex-1 resize-none rounded-xl px-3.5 py-2.5 text-sm bg-white dark:bg-[#1B1B1B] border border-black/15 dark:border-white/15 text-[#141414] dark:text-white placeholder:text-[#6B7670] dark:placeholder:text-[#7D8782] focus:outline-none focus:border-[#00A465] dark:focus:border-[#02F297] disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={busy || !assistantAvailable || !input.trim()}
            className="liso-btn-primary !px-4 !py-2.5 !text-xs shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-[#6B7670] dark:text-[#7D8782]">
          <span>
            Need a human?{" "}
            <a
              href={`mailto:${SITE.emails.hello}`}
              className="font-mono hover:text-[#00A465] dark:hover:text-[#02F297] underline underline-offset-2"
            >
              {SITE.emails.hello}
            </a>
          </span>
          {input.length > 700 && (
            <span className="font-mono">
              {input.length}/{MAX_CHARS}
            </span>
          )}
        </div>
      </form>
    </section>
  );
}
