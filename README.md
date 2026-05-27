# a11y-audit-tool

## Who am I?
I'm Saverna, and accessibility is not just something I test —
it is something I build tools around. This project is me
taking the next step from writing tests to building the
infrastructure that makes testing easier for everyone.

## What is this tool?
A command line accessibility audit tool that scans any URL
and reports every accessibility violation it finds. You give
it a web address and it gives you a full report of what is
broken and why it matters.

## Why I built it
Manual accessibility testing is important but it does not
scale. A tool like this can run on any webpage, any time,
automatically. That is how real teams catch accessibility
bugs before they ship to users.

## How it works
1. You run the tool with a URL in the terminal
2. Playwright opens that URL invisibly in a real Chrome browser
3. axe-core inspects every element on the page
4. The tool prints a report of every violation it finds

## Technologies I used and why

### axe-core
The industry standard accessibility testing engine. Used by
Google, Microsoft and Deque. It knows every WCAG rule and
checks automatically if a webpage breaks any of them.

### Playwright
A headless browser framework. It runs a real Chrome browser
invisibly in the terminal so axe-core can inspect fully
loaded webpages — not just the raw HTML.

### Node.js
JavaScript that runs in the terminal. It lets me build a
command line tool that anyone can run without opening a browser.

## What I would add next
- Save reports to a file so teams can track violations over time
- Add color coding to make critical violations stand out
- Add a score so you can see if a site is getting better or worse
- Run it automatically in a CI pipeline on every code push