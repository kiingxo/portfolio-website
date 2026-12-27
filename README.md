# Israel Soyombo — Portfolio (v2)

Personal portfolio of Israel Soyombo, Senior Software Engineer working across web apps, backend, mobile and AI.

**Live:** https://kiingxoportfolio.vercel.app

> **This is version 2**, a full redesign released in December 2026.
> If you forked or starred the original terminal-style portfolio, that was version 1. It is kept at the [`v1.0.0`](https://github.com/kiingxo/portfolio-website/tree/v1.0.0) tag.

## What changed in v2

- **New design.** The terminal theme is gone. The site is now a quiet, ruled layout: one sans face for reading, a mono face for dates and data, and a single green accent.
- **Built for phones.** The sidebar becomes a bottom tab bar on small screens, with the assistant one tap away. Long sections open short and expand on demand.
- **GitHub activity that ends on today.** The heatmap shows as many of the most recent weeks as fit the screen. Nothing scrolls sideways.
- **Light and dark.** The site follows the visitor's system theme.
- **Projects by category.** Work is grouped into Systems, Web apps, Mobile apps, AI and Websites, with links to the live site or store listing where one exists.
- **Less noise.** Repeated stats, filler copy and decorative shell commands were removed.
- **KORE.** The portfolio assistant keeps its grounding in the CV and opens as a sheet on phones.

## Stack

- [Next.js 14](https://nextjs.org) (App Router) and TypeScript
- [Tailwind CSS](https://tailwindcss.com), with the palette defined as CSS variables in `app/globals.css`
- [Framer Motion](https://www.framer.com/motion/), [Lucide](https://lucide.dev) icons and [thinking-orbs](https://www.npmjs.com/package/thinking-orbs)
- [OpenRouter](https://openrouter.ai) free models for the KORE assistant

## Run it locally

```bash
git clone https://github.com/kiingxo/portfolio-website.git
cd portfolio-website
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000.

`OPENROUTER_API_KEY` in `.env.local` is only needed for KORE. Without it the site works and the assistant says it is not configured.

## Project structure

```
app/
├── api/
│   ├── chat/route.ts                  # KORE: OpenRouter chat endpoint
│   └── github-contributions/route.ts  # Contribution data for the heatmap
├── components/
│   ├── Sidebar.tsx                    # Desktop rail
│   ├── MobileNav.tsx                  # Bottom tab bar on phones
│   ├── Home.tsx                       # Intro
│   ├── GitHubContributions.tsx        # Activity heatmap
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   └── AIAssistant.tsx                # KORE chat panel
├── lib/
│   ├── site.ts                        # Name, links, CV path, section list
│   └── israel-cv-context.ts           # What KORE is allowed to say
├── globals.css                        # Design tokens and base styles
├── layout.tsx
└── page.tsx
public/
└── Israel_Soyombo_CV.pdf
```

## Making it yours

1. Change the name, links and CV path in `app/lib/site.ts`, and replace the PDF in `public/`.
2. Edit the content at the top of each file in `app/components/`.
3. Rewrite `app/lib/israel-cv-context.ts` so the assistant only speaks from your own CV.
4. Set your GitHub username in `app/api/github-contributions/route.ts`.
5. Adjust the colors in `app/globals.css`. Each one is defined once for light and once for dark.

## Deploying

The site deploys to [Vercel](https://vercel.com) as a standard Next.js app. Add `OPENROUTER_API_KEY` in the project's environment variables to enable KORE.

## License

MIT.

## Contact

- Email: israelsoyombo@gmail.com
- GitHub: [@kiingxo](https://github.com/kiingxo)
- LinkedIn: [Israel Soyombo](https://www.linkedin.com/in/israel-soyombo-423041177)
