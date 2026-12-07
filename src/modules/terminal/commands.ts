import type {
  CommandEffect,
  TerminalContextData,
  TerminalEntry,
} from "@/modules/terminal/types";

let lineSeq = 0;
function entry(kind: TerminalEntry["kind"], text: string): TerminalEntry {
  lineSeq += 1;
  return { id: `term-${Date.now()}-${lineSeq}`, kind, text };
}

export const TERMINAL_COMMANDS = [
  "help",
  "neofetch",
  "whoami",
  "ls",
  "ls projects",
  "open",
  "cat skills",
  "cat tools",
  "cat experience",
  "cat education",
  "contact",
  "cv",
  "cd",
  "clear",
  "exit",
] as const;

export function getWelcomeEntries(data: TerminalContextData): TerminalEntry[] {
  return [
    entry(
      "accent",
      `Welcome to ${data.profile.brand_logo} Interactive Shell (Ubuntu 24.04 LTS — SecOps Lab)`
    ),
    entry(
      "output",
      `Ketik "help" untuk daftar perintah, atau gunakan Tab untuk autocomplete. Tekan Esc untuk menutup.`
    ),
  ];
}

export function executeTerminalCommand(
  rawInput: string,
  data: TerminalContextData
): CommandEffect {
  const input = rawInput.trim();
  const cmdLine = entry("command", input);

  if (!input) {
    return { entries: [] };
  }

  const [cmd, ...rest] = input.split(/\s+/);
  const lowerCmd = cmd.toLowerCase();
  const arg = rest.join(" ").trim();
  const lowerArg = arg.toLowerCase();

  switch (lowerCmd) {
    case "help":
      return {
        entries: [
          cmdLine,
          entry("accent", "Available commands:"),
          entry(
            "output",
            [
              "  neofetch         — Ringkasan profil & spesifikasi lab",
              "  whoami           — Profil singkat & fokus keahlian",
              "  ls projects      — Daftar semua project (beserta slug)",
              "  open <slug>      — Buka halaman detail project tertentu",
              "  cat skills       — Daftar Core Skills",
              "  cat tools        — Daftar Tools & Tech Stack",
              "  cat experience   — Riwayat pengalaman kerja & magang",
              "  cat education    — Riwayat pendidikan",
              "  contact          — Info kontak & social media",
              "  cv               — Buka file CV (PDF) di tab baru",
              "  cd <page>        — Pindah halaman (/, /about, /project, /contact)",
              "  clear            — Bersihkan layar terminal",
              "  exit             — Tutup terminal",
            ].join("\n")
          ),
        ],
      };

    case "clear":
      return { entries: [], clear: true };

    case "exit":
    case "quit":
      return { entries: [], close: true };

    case "whoami":
      return {
        entries: [
          cmdLine,
          entry("accent", `${data.profile.full_name}`),
          entry("output", `Roles    : ${data.profile.typed_roles.join(" | ")}`),
          entry("output", `Location : ${data.profile.location}`),
          entry("output", `\n${data.profile.hero_bio}`),
        ],
      };

    case "neofetch": {
      const host = data.profile.terminal_prompt?.trim() || "bergas@sec-lab";
      return {
        entries: [
          cmdLine,
          entry(
            "accent",
            [
              `   ____   ___   ___     ${host}`,
              "  | __ ) / _ \\ / _ \\    -----------------------------",
              `  |  _ \\| |_| | |_| |   Name     : ${data.profile.full_name}`,
              `  | |_) |  _  |  _  |   Role     : ${data.profile.typed_roles[0] ?? "Cyber Security Engineer"}`,
              `  |____/|_| |_|_| |_|   Location : ${data.profile.location}`,
              `                        Projects : ${data.projects.length} published`,
              `                        Tools    : ${data.tools.slice(0, 6).map((t) => t.name).join(", ")}`,
              `                        Blog     : ${data.profile.blog_url}`,
            ].join("\n")
          ),
        ],
      };
    }

    case "ls": {
      if (!lowerArg || lowerArg === "projects" || lowerArg === "-la") {
        const lines = data.projects.map(
          (p, i) =>
            `  ${String(i + 1).padStart(2, "0")}. [${p.category_badge}] ${p.slug}\n      ↳ ${p.short_title}`
        );
        return {
          entries: [
            cmdLine,
            entry(
              "accent",
              `Published Projects (${data.projects.length}) — ketik "open <slug>" untuk membuka:`
            ),
            entry("output", lines.join("\n")),
          ],
        };
      }
      return {
        entries: [
          cmdLine,
          entry("error", `ls: cannot access '${arg}': gunakan "ls projects"`),
        ],
      };
    }

    case "open": {
      if (!lowerArg) {
        return {
          entries: [
            cmdLine,
            entry(
              "error",
              `Penggunaan: open <slug> (contoh: open ${data.projects[0]?.slug ?? "wazuh"})`
            ),
          ],
        };
      }
      const match = data.projects.find(
        (p) =>
          p.slug.toLowerCase() === lowerArg ||
          p.slug.toLowerCase().includes(lowerArg)
      );
      if (!match) {
        return {
          entries: [
            cmdLine,
            entry(
              "error",
              `Project '${arg}' tidak ditemukan. Ketik "ls projects" untuk melihat daftar slug.`
            ),
          ],
        };
      }
      return {
        entries: [
          cmdLine,
          entry("accent", `Opening /project/${match.slug} ...`),
        ],
        navigateTo: `/project/${match.slug}`,
        close: true,
      };
    }

    case "cat": {
      if (lowerArg === "skills") {
        return {
          entries: [
            cmdLine,
            entry("accent", `Core Skills (${data.skills.length}):`),
            entry(
              "output",
              data.skills.map((s) => `  [+] ${s.description}`).join("\n")
            ),
          ],
        };
      }
      if (lowerArg === "tools") {
        return {
          entries: [
            cmdLine,
            entry("accent", `Tools & Tech Stack (${data.tools.length}):`),
            entry(
              "output",
              "  " + data.tools.map((t) => `[${t.name}]`).join("  ")
            ),
          ],
        };
      }
      if (lowerArg === "experience" || lowerArg === "exp") {
        return {
          entries: [
            cmdLine,
            entry("accent", `Experience (${data.experiences.length}):`),
            entry(
              "output",
              data.experiences
                .map(
                  (e) =>
                    `  * ${e.role}\n    ${e.company} (${e.period})\n    ${e.short_summary}`
                )
                .join("\n\n")
            ),
          ],
        };
      }
      if (lowerArg === "education" || lowerArg === "edu") {
        return {
          entries: [
            cmdLine,
            entry("accent", `Education (${data.educations.length}):`),
            entry(
              "output",
              data.educations
                .map(
                  (e) =>
                    `  * ${e.institution}\n    ${e.major} (${e.period})`
                )
                .join("\n\n")
            ),
          ],
        };
      }
      return {
        entries: [
          cmdLine,
          entry(
            "error",
            `cat: '${arg || "(kosong)"}' tidak ditemukan. Coba: cat skills | cat tools | cat experience | cat education`
          ),
        ],
      };
    }

    case "contact":
      return {
        entries: [
          cmdLine,
          entry("accent", "Contact & Social Channels:"),
          entry(
            "output",
            [
              `  Location  : ${data.profile.location}`,
              `  Email     : ${data.profile.email}`,
              `  WhatsApp  : ${data.profile.whatsapp_display}`,
              `  GitHub    : ${data.profile.github_url}`,
              `  LinkedIn  : ${data.profile.linkedin_url}`,
              `  Instagram : ${data.profile.instagram_url}`,
              `  Blog      : ${data.profile.blog_url}`,
            ].join("\n")
          ),
        ],
      };

    case "cv":
      return {
        entries: [
          cmdLine,
          entry("accent", `Membuka CV PDF (${data.profile.cv_pdf_url})...`),
        ],
        openExternalUrl: data.profile.cv_pdf_url,
      };

    case "cd": {
      const routeMap: Record<string, string> = {
        "/": "/",
        "~": "/",
        home: "/",
        about: "/about",
        "/about": "/about",
        project: "/project",
        projects: "/project",
        "/project": "/project",
        contact: "/contact",
        "/contact": "/contact",
      };
      const target = routeMap[lowerArg || "/"];
      if (!target) {
        return {
          entries: [
            cmdLine,
            entry(
              "error",
              `cd: '${arg}' bukan route valid. Gunakan: /, /about, /project, /contact`
            ),
          ],
        };
      }
      return {
        entries: [cmdLine, entry("accent", `Navigating to ${target} ...`)],
        navigateTo: target,
        close: true,
      };
    }

    default:
      return {
        entries: [
          cmdLine,
          entry(
            "error",
            `bash: ${cmd}: command not found. Ketik "help" untuk melihat daftar perintah.`
          ),
        ],
      };
  }
}
