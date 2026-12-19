# Release verification

## Functional checks

Windows, Node 24, production Next.js build and local Chrome. SITE_URL was set to the loopback test origin for SEO checks. The build, lint and TypeScript checks passed.

- All 44 XML sitemap entries returned successfully. Checks covered headings, unique titles, descriptions, canonical destinations, linked page paths, document width at 320, 390 and 1440 pixels and browser errors.
- The custom missing page returned HTTP 404. The main navigation, mobile menus, search, carousel, pillar explorer, architecture layers, capability matrix, technology network and editorial filters passed scripted checks.
- With JavaScript disabled, the home page exposed all four pillar panels and all five layer explanations. Search, filtering, diagram selection and enhanced submission feedback require JavaScript.
- Eight representative pages passed the selected automated axe rules. This is a partial accessibility check. Screen-reader, high-zoom and real-device review remain useful.
- The application wrote one synthetic record of each type to a disposable PostgreSQL database. Browser submissions received HTTP 201 after persistence. Honeypot abuse, missing consent, cross-origin submission, invalid PDF and excessive requests were rejected. Unconfigured preview delivery returned HTTP 503.
- The temporary database was stopped after verification. External email and clean-file acceptance through a live private ClamAV service were not tested. No mail was sent.
- The brand guide loaded all artwork and fit 390 and 1280 pixel windows.

## Homepage lab measurements

| Device simulation | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 99 | 100 | 100 | 100 | 0.9 s | 0 | 60 ms |
| Mobile 1 | 93 | 100 | 100 | 100 | 0.9 s | 0 | 310 ms |
| Mobile 2 | 93 | 100 | 100 | 100 | 1.1 s | 0 | 330 ms |
| Mobile 3 | 93 | 100 | 100 | 100 | 1.1 s | 0 | 310 ms |

These are local Lighthouse scores for the homepage. A separate mobile run during other activity scored 70 with 2,590 ms of total blocking time. The three isolated repeat runs above used the same build. Long tasks and JavaScript execution deserve additional testing on a mid-range phone. Set REPEAT_MOBILE=1 to repeat the three trials with qa/lighthouse.mjs.

The longest event duration recorded in a small set of local mobile taps was 72 ms. This is a diagnostic sample. Field INP needs real user traffic.

Before launch, validate the deployment origin, live providers, privacy and retention settings, brand clearance and editorial approvals listed in the README.
