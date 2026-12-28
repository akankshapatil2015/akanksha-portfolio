import type { StaticImageData } from 'next/image';
import antigravityScreenshot from '@/assets/antigravity.png';
import agentCover from '@/assets/blog/agent-cover.png';
import agentLoop from '@/assets/blog/agent-loop.png';
import antigravityCover from '@/assets/blog/antigravity-cover.png';
import antigravityDropped from '@/assets/blog/antigravity-dropped.webp';
import antigravityLoop from '@/assets/blog/antigravity-loop.png';
import cwvCover from '@/assets/blog/cwv-cover.png';
import cwvThresholds from '@/assets/blog/cwv-thresholds.png';
import passkeysCover from '@/assets/blog/passkeys-cover.png';
import passkeysFlow from '@/assets/blog/passkeys-flow.png';

export interface BlogImage {
  src: StaticImageData;
  /** Describes what the image shows, for screen readers and search. */
  alt: string;
  caption?: string;
}

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Shown after the section's text. */
  figure?: BlogImage;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** About 150–160 characters: shown on the card and as the meta description. */
  description: string;
  /** The main search phrase the post is written to rank for. */
  keyword: string;
  /** ISO date (YYYY-MM-DD). Set it to the real day you publish. */
  publishedAt: string;
  tags: string[];
  /** 1200×630: shown on the card, at the top of the post and as the share preview. */
  cover: BlogImage;
  sections: BlogSection[];
  /**
   * Drafts are visible in `next dev` (with a banner) but are excluded from
   * production builds, the home page, the sitemap and static params.
   */
  draft: boolean;
}

const allPosts: BlogPost[] = [
  {
    slug: 'antigravity-clone-matter-js',
    title: 'How I Built an Antigravity Clone with Matter.js and Canvas',
    description:
      'How I built an antigravity physics playground with Matter.js, Canvas and plain JavaScript: how it works, the bugs I found when I reread my code, and how I fixed them.',
    keyword: 'matter.js antigravity clone',
    publishedAt: '2026-12-28',
    tags: ['JavaScript', 'Matter.js', 'Canvas'],
    cover: {
      src: antigravityCover,
      alt: 'Antigravity: colourful word pills such as Physics, Bounce and Drag Me floating upwards.',
    },
    sections: [
      {
        heading: 'Why I built it',
        paragraphs: [
          'Most of my professional work is React and Next.js: components, state, page speed and SEO. In that world the browser handles layout, and things stay where you put them. In March 2026 I built something where they do not, and in December I came back to fix what I had got wrong.',
          'My Antigravity clone is a small physics playground inspired by the browser experiments where a page loses its grip and everything tumbles down. (It has nothing to do with Google’s AI code editor of the same name.) It has no framework and no build step, just one HTML file, one CSS file and about 420 lines of my own JavaScript, with Matter.js handling the physics.',
        ],
      },
      {
        heading: 'What it does',
        paragraphs: [
          'The page opens with 12 colourful word pills falling through a night sky. Click or tap an empty spot to add another, type a word of your own, or grab a pill and throw it. The buttons switch gravity between down, up and zero, blast everything away from the centre, or clear the screen.',
          'My favourite button is Drop Page. The title, the word box and the buttons themselves fall down and join the pile. You can throw them around, and the buttons still work when you click them. Restore Page, or the Escape key, sends everything back to its place.',
        ],
        figure: {
          src: antigravityDropped,
          alt: 'The Antigravity clone after pressing Drop Page: the title, word box and buttons lie at the bottom of a starry screen among colourful word pills.',
          caption: 'After pressing Drop Page, the title and buttons land among the pills.',
        },
      },
      {
        heading: 'The key idea: physics and drawing are separate jobs',
        paragraphs: [
          'Matter.js does not need to draw anything. It keeps a list of invisible rigid bodies and works out where each one should be after gravity, collisions, bounce and friction. Drawing them is a separate job.',
          'So I wrote my own render loop. On every frame it clears the canvas, reads each body’s position and angle, and draws a rounded pill with a word on it. If you know React, the split feels familiar: the physics world is the state, and the canvas is a view of it. The difference is that nothing re-renders for you. You redraw everything, every frame.',
        ],
        figure: {
          src: antigravityLoop,
          alt: 'Your input applies forces to Matter.js, which calculates gravity, collisions, bounce and friction. Canvas reads each body’s x, y and angle and draws every pill, then the next frame begins.',
          caption: 'Input changes the physics world, and the canvas draws whatever that world looks like now.',
        },
      },
      {
        heading: 'How the page itself falls',
        paragraphs: [
          'The falling title and buttons are not drawn on the canvas. They are still the real HTML elements. When you press Drop Page, the code measures each one, creates a physics body of the same size in the same place, and then moves the element on every frame with a CSS transform.',
          'This works because of the split above. Matter.js does not care whether a body ends up as a canvas drawing or a button. The fiddly part was telling a throw from a click: if you drag a button more than 10 pixels, the click that follows is ignored, so throwing Clear does not clear the screen.',
        ],
      },
      {
        heading: 'Four details that make it work',
        bullets: [
          'Pills that fit their words: before creating a body, the code measures the text with the Canvas API and adds padding. The physics shape and the drawn shape use the same size, so pills touch where they look like they touch.',
          'Walls you cannot see: four static bodies sit just outside the play area, and the floor stops above the buttons. Without them, every pill would fall out of view and never come back.',
          'Tap or drag: both start with a press on the same canvas. A new pill appears only if the press began on empty space and moved no more than 10 pixels.',
          'Antigravity in one number: vertical gravity is 1 for down, -1 for up and 0 for zero gravity. A little air friction means floating pills slow down instead of drifting forever.',
        ],
      },
      {
        heading: 'The explosion did not work the way I described it',
        paragraphs: [
          'My README said that pills closer to the centre got a stronger push. When I reread the code, I found that was not true. The force was divided by the distance, but then multiplied by the horizontal and vertical offsets, which grow with that same distance. The two cancelled out, so every pill got an equally strong push and only the direction changed. It looked good on screen, which is exactly why the mistake was easy to miss.',
          'Now the code sets each pill’s speed directly, from 28 at the centre down to 14 at the furthest corner. Pills resting on the floor had another problem: most of them were being pushed into it. They are now launched up and off it instead.',
        ],
      },
      {
        heading: 'What else I fixed',
        bullets: [
          'Resizing: the canvas used to resize with the window while the invisible walls stayed where they were. Now the walls are rebuilt, and any pill left outside is moved back in.',
          'Sharpness: the canvas ignored the device pixel ratio, so text could look soft on high-density screens. It now draws at the screen’s real resolution.',
          'Speed: every pill was drawn with a blurred shadow on every frame. Each one is now drawn once to a small hidden canvas, and that image is reused.',
          'Too many pills: there was no limit. Now there are at most 150, fewer on small screens, and the oldest go first.',
          'Touch: tapping did not add pills on a phone, because Matter.js cancels touch events on the canvas and the click never arrives. Pointer events cover mouse, touch and pen.',
        ],
        figure: {
          src: antigravityScreenshot,
          alt: 'The first version of the Antigravity clone: word pills piled along the bottom of a starry screen, some of them hidden behind the buttons.',
          caption: 'The first version, from March 2026. Pills could end up behind the buttons, so I raised the floor.',
        },
      },
      {
        heading: 'What I would do next',
        bullets: [
          'Accessibility: the page should respect the reduced-motion setting, and the canvas needs a text alternative.',
          'Structure: everything is in one script file. I would split the physics, the drawing and the falling page into separate modules.',
        ],
      },
      {
        heading: 'Key takeaways',
        bullets: [
          'A physics engine calculates and a canvas draws. Keeping them apart keeps the code small.',
          'Most of the realism comes from a few numbers: gravity, bounce, friction and air friction.',
          'Looking right is not the same as being right, so reread your own code and check what the maths actually does.',
          'You can play with the live demo or read the source from the Projects section of this site.',
        ],
      },
    ],
    draft: false,
  },
  {
    slug: 'core-web-vitals-explained',
    title: 'What Are Core Web Vitals? A Plain-English Guide to LCP, CLS and INP',
    description:
      'Core Web Vitals measure how fast, stable and responsive a page feels. Here is what LCP, CLS and INP mean, the scores to aim for, and how to improve them.',
    keyword: 'core web vitals explained',
    publishedAt: '2026-12-27',
    tags: ['SEO', 'Performance', 'Web'],
    cover: {
      src: cwvCover,
      alt: 'Core Web Vitals: gauges showing good scores for LCP, CLS and INP next to a browser window with its largest element highlighted.',
    },
    sections: [
      {
        heading: 'Why a “slow” website is really three different problems',
        paragraphs: [
          'You open a page and stare at a blank screen. Or the page loads, you go to tap a link, and an ad pushes everything down so you tap the wrong thing. Or you press a button and nothing seems to happen for a second. All three feel like a “slow website”, but they are different problems with different fixes.',
          'Google measures each of them with a metric, and together those three metrics are called Core Web Vitals. With Core Web Vitals explained in plain English, you will know what each score means, what number to aim for, and what usually fixes a bad one.',
        ],
      },
      {
        heading: 'What are Core Web Vitals?',
        paragraphs: [
          'Core Web Vitals are three measurements from Google that describe how a page feels to real visitors: how quickly the main content appears (LCP), how stable the layout is while it loads (CLS), and how quickly the page responds when you interact with it (INP).',
          'They are part of the signals Google Search uses to understand page experience. It is worth being honest about how much they matter, though: Google says great scores do not guarantee top rankings, and a relevant, helpful page still matters most. Think of Core Web Vitals as a tie-breaker for search and, more importantly, a direct measure of whether visitors stay or leave.',
        ],
        figure: {
          src: cwvThresholds,
          alt: 'Thresholds for each metric. LCP: good up to 2.5 seconds, poor over 4 seconds. INP: good up to 200 milliseconds, poor over 500 milliseconds. CLS: good up to 0.1, poor over 0.25.',
          caption: 'The “good”, “needs improvement” and “poor” ranges for each Core Web Vital.',
        },
      },
      {
        heading: 'LCP: how fast the main content appears',
        paragraphs: [
          'Largest Contentful Paint (LCP) is the time it takes for the largest image or block of text in view to finish rendering. On most pages that is the hero image, a product photo or the main headline. It is the moment a visitor feels the page has actually loaded.',
          'A good LCP is 2.5 seconds or less. Anything over 4 seconds is rated poor.',
        ],
        bullets: [
          'Common causes: a slow server response, a large hero image that has not been resized or compressed, CSS and JavaScript that block rendering, and lazy-loading the hero image by mistake, which tells the browser to fetch the most important image last.',
          'What usually fixes it: serve images in modern formats such as WebP or AVIF at the size they are displayed, tell the browser the hero image is a priority (for example with fetchpriority="high" or a preload hint), use a CDN, and remove or defer code that blocks the first render.',
        ],
      },
      {
        heading: 'CLS: whether the page jumps around',
        paragraphs: [
          'Cumulative Layout Shift (CLS) measures how much visible content moves unexpectedly while you are using the page. Unlike the other two metrics it is a score, not a time: the more content moves, and the further it moves, the higher the number.',
          'A good CLS is 0.1 or less. Anything over 0.25 is rated poor.',
        ],
        bullets: [
          'Common causes: images and videos without a width and height, ads, embeds or cookie banners that are inserted without reserved space, and web fonts that swap in at a different size from the fallback font.',
          'What usually fixes it: always give images and videos dimensions or an aspect ratio, reserve a fixed space for ads and banners before they load, and choose fallback fonts that closely match the size of your web font.',
        ],
      },
      {
        heading: 'INP: how quickly the page reacts',
        paragraphs: [
          'Interaction to Next Paint (INP) measures the delay between an interaction, such as a tap, a click or a key press, and the moment the screen visibly updates in response. It looks at interactions across the whole visit, not just the first one. INP replaced the older First Input Delay (FID) metric as a Core Web Vital in March 2024.',
          'A good INP is 200 milliseconds or less. Anything over 500 milliseconds is rated poor.',
        ],
        bullets: [
          'Common causes: long JavaScript tasks that keep the browser’s main thread busy, heavy third-party scripts such as chat widgets and trackers, and interfaces that re-render far more than they need to after each click.',
          'What usually fixes it: break long tasks into smaller pieces, ship less JavaScript, load non-essential third-party scripts later, and keep the work done inside click and input handlers small.',
        ],
      },
      {
        heading: 'How to check your own scores',
        paragraphs: [
          'There are two kinds of data, and the difference matters. Field data comes from real Chrome users visiting your site, and it is what Google uses. A page passes when at least 75% of visits have a good experience, which is called the 75th percentile. Lab data comes from a simulated test on a single device. It is less realistic, but it is repeatable, which makes it the best tool for finding and fixing problems.',
          'The easiest place to start is PageSpeed Insights: paste in a URL and it shows field data at the top (if your site has enough traffic) and a lab test from Lighthouse underneath, with a list of suggested fixes. For a whole site, the Core Web Vitals report in Google Search Console groups pages by problem, so you can see which templates need attention. While developing, the Lighthouse panel in Chrome DevTools gives you the same lab test on your own machine.',
          'On large sites, the fix almost never happens one page at a time. Working on technical SEO for a site with more than 4,000 pages, I found the real gains come from fixing shared templates and components, such as how every page loads its images, so one change improves thousands of pages at once.',
        ],
      },
      {
        heading: 'Key takeaways',
        bullets: [
          'LCP is loading speed: aim for 2.5 seconds or less, and start by optimizing your hero image.',
          'CLS is visual stability: aim for 0.1 or less, and start by giving every image and ad a reserved space.',
          'INP is responsiveness: aim for 200 milliseconds or less, and start by cutting unnecessary JavaScript.',
          'Check field data in PageSpeed Insights or Search Console, then use Lighthouse to find and fix the cause.',
        ],
      },
    ],
    draft: false,
  },
  {
    slug: 'passkeys-explained',
    title: 'Passkeys Explained: Why Passwords Are Being Replaced and How to Switch',
    description:
      'Passkeys let you sign in with your fingerprint, face or PIN instead of a password, and they cannot be phished. Here is how they work and how to set one up.',
    keyword: 'what are passkeys',
    publishedAt: '2026-12-27',
    tags: ['Cybersecurity', 'Privacy', 'How-to'],
    cover: {
      src: passkeysCover,
      alt: 'Passkeys: a phone sign-in screen with a fingerprint prompt and a key, next to a crossed-out password field.',
    },
    sections: [
      {
        heading: 'The trouble with passwords',
        paragraphs: [
          'Most of us have too many passwords to remember, so we reuse them or make them simple. When one website is breached, attackers try those same email and password pairs everywhere else. And even a strong, unique password does not help if a convincing fake login page tricks you into typing it in.',
          'Passkeys are designed to fix all three problems at once, and Apple, Google and Microsoft all support them. So what are passkeys, how do they work, and should you switch? Here is a plain-English guide.',
        ],
      },
      {
        heading: 'What are passkeys?',
        paragraphs: [
          'A passkey is a way to sign in without a password. Instead of typing something you remember, you confirm it is you the same way you unlock your phone or laptop: with your fingerprint, your face or your screen-lock PIN.',
          'Behind the scenes, a passkey is a secure digital credential stored on your device or in your password manager. There is nothing to remember, nothing to type and nothing for you to accidentally give away.',
        ],
      },
      {
        heading: 'How passkeys work, without the maths',
        paragraphs: [
          'Every passkey comes in two matching halves. Think of it as a lock and a key. When you create a passkey for a website, the website keeps the lock (called the public key), and your device keeps the only key that fits it (called the private key).',
          'When you sign in, the website sends your device a one-time challenge. You unlock your device with your fingerprint, face or PIN, and your device uses its private key to answer the challenge. The website checks that answer against its lock. If it fits, you are in. Your private key is never sent to the website.',
          'This is based on open standards called FIDO2 and WebAuthn, developed by the FIDO Alliance together with the major technology companies, which is why passkeys work across browsers, phones and computers.',
        ],
        figure: {
          src: passkeysFlow,
          alt: 'Passkey sign-in in four steps: the website sends a one-time challenge, you unlock your device with fingerprint, face or PIN, the device signs the challenge with its private key, and the website checks it with the public key.',
          caption: 'The website only ever stores the public key. The private key is never sent to it.',
        },
      },
      {
        heading: 'Why passkeys are safer than passwords',
        bullets: [
          'They cannot be phished. A passkey is tied to the exact website it was created for. If a fake site that looks like your bank asks you to sign in, your device simply will not use your bank’s passkey there.',
          'A data breach leaks nothing useful. Websites only store the public “lock”. Stealing it does not let anyone sign in as you.',
          'No weak or reused passwords. Every passkey is unique to one account on one website, and you never have to invent one.',
          'Nothing to type, so nothing to shoulder-surf, and no one-time codes to copy across.',
        ],
      },
      {
        heading: 'How to set up your first passkey',
        paragraphs: [
          'A Google account is a good place to start, because it unlocks so much else. Sign in, open your Google Account settings, go to the Security section and look for the passkeys option, then choose to create a passkey. Your phone or computer will ask for your fingerprint, face or PIN, and that is it. Next time you sign in, choose the passkey option instead of typing your password.',
          'Apple accounts, Microsoft accounts and a growing list of apps and websites work in a similar way: look for “passkeys” in the account’s security or sign-in settings. Many sites will also offer to create one right after you sign in.',
          'Signing in on a computer that does not have your passkey is easy too. The website shows a QR code, you scan it with your phone, and your phone confirms the sign-in after checking it is physically nearby.',
        ],
      },
      {
        heading: 'What if I lose my phone?',
        paragraphs: [
          'This is the most common worry, and the answer is usually reassuring. Passkeys saved in iCloud Keychain, Google Password Manager or a password manager such as 1Password or Bitwarden are synced, end-to-end encrypted, to your other devices signed in to the same account. Get a new phone, sign in, and your passkeys come back.',
          'Even so, keep a backup way in: a second device, recovery codes or a recovery email and phone number. And be aware that moving passkeys from one company’s ecosystem to another is still improving, so if you switch between, say, Android and iPhone often, a cross-platform password manager can make life easier.',
        ],
      },
      {
        heading: 'Key takeaways',
        bullets: [
          'A passkey lets you sign in with your fingerprint, face or PIN instead of a password.',
          'Passkeys cannot be phished, and a website breach does not expose them.',
          'Start with your most important account, such as Google, Apple or Microsoft, then add others as sites offer it.',
          'Keep a recovery option set up, just in case.',
        ],
      },
    ],
    draft: false,
  },
  {
    slug: 'what-is-an-ai-agent',
    title: 'What Is an AI Agent? A Beginner’s Guide to the Next Wave of AI',
    description:
      'An AI agent does not just answer questions: it plans steps, uses tools and takes actions to finish a task. Here is how agents work, real examples and the risks.',
    keyword: 'what is an ai agent',
    publishedAt: '2026-12-27',
    tags: ['AI', 'Explainer'],
    cover: {
      src: agentCover,
      alt: 'AI agents: a loop of plan, act and check around a goal, with search, code and calendar tools.',
    },
    sections: [
      {
        heading: 'From answers to actions',
        paragraphs: [
          'Ask a chatbot “What are some good flights from Pune to Goa next Friday?” and you get an answer: a list of options you still have to check and book yourself. Now imagine saying “Find the cheapest morning flight from Pune to Goa next Friday and add it to my calendar”, and the task simply gets done.',
          'That second assistant is an AI agent. So what is an AI agent, exactly, and how is it different from the chatbots most of us already use? This guide explains how agents work, where you can find them today and what to watch out for.',
        ],
      },
      {
        heading: 'Chatbot vs AI agent',
        paragraphs: [
          'A chatbot responds to one message at a time. You ask, it answers, and then it waits for you. Every next step is yours.',
          'An AI agent is given a goal rather than a question. It works out the steps needed to reach that goal, carries them out, looks at what happened and decides what to do next, repeating until the job is finished or it needs your input. In short: a chatbot talks, an agent acts.',
        ],
      },
      {
        heading: 'How an AI agent works',
        paragraphs: ['Most AI agents are built from the same five parts.'],
        bullets: [
          'The model: a large language model, the same kind of AI behind popular chatbots, which reads the goal and decides the next step.',
          'Tools: things the agent is allowed to use, such as web search, a calculator, a code editor, a calendar, email or a company’s internal systems.',
          'The loop: plan, act, check the result, then plan again. This loop is what lets an agent recover when a step does not go as expected.',
          'Memory: notes on what it has already done and learned during the task, so it does not repeat itself or lose track.',
          'Guardrails: limits on what it is allowed to do, and rules about when it must stop and ask a human before acting.',
        ],
        figure: {
          src: agentLoop,
          alt: 'An AI agent takes a goal from you, then repeats plan, act and check, using tools such as web search, code and email, within guardrails, until the task is done or it asks you.',
          caption: 'An agent loops through plan, act and check, using tools within the limits it is given.',
        },
      },
      {
        heading: 'Real examples you can see today',
        bullets: [
          'Coding agents: tools such as GitHub Copilot, Cursor and Claude Code can read a codebase, make changes across several files, run the tests and fix what fails. As a frontend developer I use AI coding tools every day for debugging, exploring unfamiliar code and refactoring, and I review every change before it goes in.',
          'Browser agents: assistants that open websites and click, type and scroll for you to complete tasks such as research, form filling or shopping.',
          'Customer-support agents: systems that can look up your order, check a refund policy and process the refund, handing over to a human when a case is unusual.',
        ],
      },
      {
        heading: 'Risks and limits',
        paragraphs: [
          'Agents are powerful precisely because they can take actions, and that is also what makes their mistakes more serious than a chatbot giving a wrong answer.',
        ],
        bullets: [
          'Mistakes compound: a small error early in a long task can lead every later step in the wrong direction.',
          'Prompt injection: a web page, document or email can contain hidden instructions designed to trick an agent into doing something its user never asked for. It is ranked as the top risk in the OWASP Top 10 for Large Language Model Applications.',
          'Permissions: an agent that can read your email or make payments needs tight limits on what it can access and do.',
          'Human in the loop: for anything important or irreversible, such as sending money, deleting files or emailing people, a good agent should stop and ask you first.',
        ],
      },
      {
        heading: 'What this means for you',
        paragraphs: [
          'AI agents are already good at repetitive, multi-step work: gathering information, filling in routine details and handling well-defined tasks. They are not yet reliable enough to be left alone with anything important, so the best way to use them today is as a fast assistant whose work you check.',
          'The shift is simple to remember: we are moving from AI that tells us what to do to AI that does it for us. Learning how to give agents clear goals, and how to check their work, is quickly becoming a useful everyday skill.',
        ],
      },
      {
        heading: 'Key takeaways',
        bullets: [
          'A chatbot answers questions; an AI agent takes actions to complete a goal.',
          'Agents combine a language model, tools, a plan-act-check loop, memory and guardrails.',
          'Coding, browsing and customer support are where agents are most visible today.',
          'Watch for compounding mistakes and prompt injection, and keep a human in the loop for important actions.',
        ],
      },
    ],
    draft: false,
  },
];

const showDrafts = process.env.NODE_ENV === 'development';

/** Posts visible in this environment (drafts only in development), newest first. */
export const blogPosts: BlogPost[] = allPosts
  .filter((post) => showDrafts || !post.draft)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** Estimated reading time in minutes, at about 200 words per minute. */
export function readingTime(post: BlogPost): number {
  const text = post.sections
    .flatMap((section) => [section.heading, ...(section.paragraphs ?? []), ...(section.bullets ?? [])])
    .join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
