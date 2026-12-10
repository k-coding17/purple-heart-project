<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Working in this repo

The Purple Heart Project (PHP) website is a collaboration between two people: the PHP operator and the developer (the user). The PHP operator is an older adult without a software development background and is close to the developer, like family. In reports, messages, and explanations for the operator, use a warm, conversational tone that fits their relationship. Keep it respectful and avoid stiff or overly formal wording. Describe what people will see or be able to do on the website, and explain any technical term the operator needs to make a decision. Write every report for the operator in English.

Two AI agents work here in turns: Claude (in Cursor) and Codex. Both work on the same local folder, never at the same time. This file is the one set of rules for both. Change the rules here, not in tool-specific settings.

## Live site and rebuild

Purple Heart Project is a real nonprofit charity. Its current public website is [www.thepurpleheartproject.org](https://www.thepurpleheartproject.org/), built and hosted on Wix. This repository contains the replacement website, which is still in development. The current Wix site continues to serve visitors while the replacement is being built and reviewed.

Once the replacement is ready and the developer approves the launch, it will replace the Wix site at the same public address. Visitors will continue to use `www.thepurpleheartproject.org`. A preview deployment or a deployment from `main` does not by itself switch the public domain. Treat the domain cutover as a separate launch step, and keep the current Wix site serving visitors until that cutover is approved.

## Branches

The project uses a three-branch workflow:

- `main`: the production branch for the replacement site. The Wix site serves the public domain until launch.
- `staging`: the preview used to review changes before they go live.
- `dev`: the developer's branch for work in progress.

Stay on the checked-out branch unless the developer asks you to switch or create a branch.

## Starting and finishing each task

- **Start:** read `HANDOFF.md` at the start of every task, then run `git status` and `git log -10`. The other agent may have changed things since your last task.
- **Uncommitted changes you did not make** belong to the developer or the other agent. Leave them in place and build on top of them. A working tree full of uncommitted changes is normal here.
- **Finish:** run `npx tsc --noEmit` and `npm run lint`, then update `HANDOFF.md` with the result of the task. Tell the developer which files changed.
- **Commits:** never commit or push without the developer's go-ahead.
- **Commit messages:** one sentence saying what changed, in the style of the existing history.

## Handoff

Update `HANDOFF.md` at the end of every task, including when the same agent will continue. Keep the latest project state, decisions, and open items that still matter, and replace stale entries. When switching agents, make sure the memo stands on its own.

- **Write it for a reader starting cold.** The next agent has not seen your conversation. Give file paths and say what each change was for.
- **Keep the existing section order:** what was done, current state, decisions, open questions, cautions, suggested next steps.
- **Mark what you did not verify.** Separate "checked" from "changed but not looked at".
- **Write it in Korean.** Keep file names, commands, and code in English.
- **Check the memo against the files.** If they disagree, use the current code and tell the developer what differs.

## Reports for the PHP operator

When the developer asks for a report for the PHP operator, use `HANDOFF.md` as the starting point and verify relevant details against the current project state. Write the report in English, every time. Lead with the major updates, explain what they mean for website visitors or day-to-day operations, and include each item the developer asks you to cover. Make any requests for photos, information, or decisions specific and easy to act on. Clearly distinguish changes the operator can review now from plans and changes that are already live. Use short sentences and familiar words suited to a reader without a software development background.

For each new report, cover work completed after the last report the developer confirmed sending, unless the developer asks for a recap. Record that send and the version it covered in `HANDOFF.md` so the next report has a clear starting point.

## Design rules

The homepage (`app/page.tsx`) is the reference for section spacing, heading sizes, and card style.

- **Sub-pages are built from two components.** `PageHeader` is the navy title band; `PageSection` is each band below it and sets the background, width, spacing, and heading. Use `layout="split"` for text sections and `layout="stack"` for grids and lists. Do not hand-write section wrappers on sub-pages.
- **Colours come from the tokens in `app/globals.css`.** Do not write hex codes or Tailwind palette colours (`gray-*`, `slate-*`, and so on).
- **Cards:** `rounded-lg border border-line bg-white`.
- **Light backgrounds:** `bg-paper` (default), `bg-brand-light` (alternate sections), `bg-white` (cards). Borders use `border-line`.
- **Text:** `text-brand` for headings and primary text, `text-brand-mid` for secondary text.
- **Accent:** `accent` (purple) for links, icons, and buttons on light backgrounds.
- **Dark bands:** `bg-brand-dark` (navy) or `bg-accent-deep` (purple). On dark backgrounds, buttons and icons use `maple`.
- **Red is for Donate only:** `bg-donate` appears on Donate buttons and nowhere else.
- **Fonts:** `h1` and `h2` are serif automatically; do not override that. Everything else stays sans. Use `font-serif` for large numbers and pull quotes.

## Site text

Do not reword, add, or remove user-facing text unless asked. If a design change needs new text, point it out in your summary so the developer can review it.

## Each other's work

- Change only what the task asks for. Do not restyle, refactor, or revert unrelated code.
- If something outside the task looks wrong, report it instead of fixing it.
