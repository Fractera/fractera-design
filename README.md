# Fractera Design — Claude Code design skills and website templates

**A free, public catalog of design skills for Claude Code.** Each skill has its own described page and a live preview: the same landing page drawn by a different design skill, on desktop and phone. Pick a look, see your own site in it, approve the one you like — the whole path runs in Telegram, on your phone.

<p align="center">
  <img src="https://img.shields.io/badge/Claude_Code-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Claude Code">
  <img src="https://img.shields.io/badge/Design_skills-7C3AED?style=for-the-badge" alt="Design skills">
  <img src="https://img.shields.io/badge/Website_templates-F7C600?style=for-the-badge" alt="Website templates">
  <img src="https://img.shields.io/badge/Web4_ready-1A73E8?style=for-the-badge" alt="Web4 ready">
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram">
  <img src="https://img.shields.io/badge/License-MIT-FACC15?style=for-the-badge" alt="MIT license">
</p>

<p align="center">
  <a href="https://fractera.ai"><img src="public/og-home-en.jpg" alt="Fractera design studio: Claude Code design skills and templates — from one sentence to a finished site" width="100%"></a>
</p>

<p align="center">
  <a href="https://design.fractera.ai"><b>Open the catalog</b></a> ·
  <a href="https://fractera.ai"><b>Get Fractera free</b></a> ·
  <a href="https://github.com/Fractera/web4-node-starter-kit"><b>Main repository</b></a>
</p>

## What is this?

Claude Code can build a website from a sentence, but the look it picks is generic unless you give it a design skill. Fractera Design collects **108 design skills** for Claude Code in one place and shows what each one really produces: a full landing page per skill, with its desktop and phone pictures, so you choose by eye and not by a description.

- **One described page per skill** — what it is, who made it, its license and stars, and what it is good at.
- **One live preview per skill** — the same product, drawn by the skill alone.
- **A machine-readable list** — `index.json`, read by the design studio of every Fractera node.
- **Static and fast** — plain pages served from cache, readable without JavaScript.

## Why use design skills?

A design skill is a set of instructions that teaches Claude Code a point of view: type, colour, spacing, motion, what to avoid. The same brief in two skills gives two different sites. Comparing them before you commit saves hours of rework, and the one you approve becomes the look of your whole project: fonts, colours of both themes, type scale, corners and spacing.

## How it works

1. You describe your site in one sentence, in text or by voice.
2. The studio shows your own site drawn in up to five skills.
3. You approve one. The agent builds every page in that look.

Everything happens in the person's own Telegram, on their own computer or server. No account on a platform, no lock-in.

## Part of Fractera

This repository is one **element** of a Fractera node: a small server with its own folder, address, passport and agent. Its job is to keep and show the design previews. You do not need to run it yourself.

**Everything you need — the core, the control panel, the agents and every element, this one included — is in the main repository, and it starts automatically.**

### [Fractera/web4-node-starter-kit](https://github.com/Fractera/web4-node-starter-kit)

Self-hosted AI workspace for solo developers using Claude Code. Install it there, and the design studio, with this catalog, is ready on your own machine.

<p align="center">
  <a href="https://github.com/Fractera/fractera-design"><img src="public/video/git-star.gif" alt="Star the project on GitHub" width="400"></a>
</p>

## Links

| | |
|---|---|
| Catalog and previews | https://design.fractera.ai |
| Fractera | https://fractera.ai |
| Main repository | https://github.com/Fractera/web4-node-starter-kit |

## For developers

<details>
<summary>The contract this element keeps</summary>

- `OWN-SERVICE-PROPS/` — the passport, the element's main door (`GET /api/own-service-props`); `NODE-CONTRACT.json` — what the node needs to install it.
- The port comes from the `PORT` environment variable.
- `GET /api/health` answers 200 without a session.
- Sign-in only through the node's auth element; stored data only through the node's data element.
- Public pages stay static.

Run on its own:

```
npm install
npm run build
PORT=24683 node .next/standalone/server.js
```

</details>

<details>
<summary>Callers — who calls, whose key pays, whose history (core step 920)</summary>

Every element of the node may call this element's doors. Three things are the same in every native element; everything else — the
request, the settings, the provider — is its own.

1. **Who calls** — from the key in `X-Node-Key`, never from the request: `nodeCaller()` (`lib/node-key.ts`) gives `{ kind: "node" }` or
   `{ kind: "element", id }`. An «element id» in a body is never trusted.
2. **Whose key pays** — the card (`OWN-SERVICE-PROPS/A2A-CARD.json`) says it: an integration of `process`
   (`{ kind: "integration", what, service, env, docs, keys, payer, fallback }`) and, on every door that pays, `spends: ["<ENV NAME>"]`.
   `payer: "caller"` — each caller pays with its own key; `payer: "owner"` — the owner pays, for the project's own callers only. A
   caller of another owner never runs on the owner's key: provider licences forbid passing it on.
3. **The request** — this element's own input, as the card's `input` example shows.

Always also: the cost of the call in every answer; history and memory belong to the caller and another caller never reads them; one
line of the node's ledger per paid call (`lib/usage-ledger.cjs`). This element calls no paid provider today.

</details>

## License

MIT.

---

<sub>Keywords: Claude Code design skills, Claude Code skills catalog, AI website design, landing page templates, UI/UX skills for AI agents, design system for Claude Code, Web4, A2A, Telegram website builder.</sub>
