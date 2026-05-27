# What I Learned — a11y-audit-tool

## How audit.js works — step by step
1. Takes a URL from the terminal
2. Opens that URL in an invisible Chrome browser
3. Injects axe-core into the page
4. Runs the accessibility checks
5. Prints a report of every violation

This is how I can audit ANY website automatically —
not just apps I built myself.

## axe-core
The accessibility testing engine. It knows every WCAG rule
and checks if a webpage breaks any of them. Used by Google,
Microsoft and Deque — the company Apple uses for accessibility
consulting.

## Playwright
A headless browser — a real browser that runs invisibly in
the terminal. It opens a webpage, loads all the content, then
lets axe-core inspect it. Using Playwright means my tool can
run in CI pipelines, not just on my laptop.

## Why I started with Chrome
Playwright supports Chrome, Firefox and Safari/WebKit.
I started with Chrome because it is the most widely used
browser. A complete accessibility audit would test all three
because some bugs only appear in specific browsers.
This is something I would add in the next version of this tool.

## npm
Node's package manager — like an app store for code libraries.
Running npm install downloads the tools I need from that store.

## WCAG
Web Content Accessibility Guidelines — the international
standard for web accessibility. WCAG AA is what most companies
aim for. My tool checks against these standards automatically.

## Interview questions I can answer

Q: What is axe-core?
A: It is an accessibility testing engine that checks webpages
against WCAG standards automatically. I used it to build a
CLI tool that audits any URL for violations.

Q: Why Playwright instead of just opening a browser?
A: Playwright lets me automate browser interactions in the
terminal without a GUI. That means my tool can run in CI
pipelines — not just on my laptop.

Q: What is WCAG?
A: Web Content Accessibility Guidelines — the international
standard for web accessibility. WCAG AA is what most companies
aim for legally.

Q: Why did you start with Chrome?
A: Chrome is the most widely used browser so it made sense
to start there. Playwright also supports Firefox and Safari
and a complete audit would test all three since some
accessibility bugs only appear in specific browsers.




## First audit results — example.com
My tool found 2 real accessibility violations on example.com:
1. No main landmark — VoiceOver users cannot skip to main content
2. Content not wrapped in landmarks — screen reader navigation breaks

13 checks passed. This shows the tool works and finds real issues.