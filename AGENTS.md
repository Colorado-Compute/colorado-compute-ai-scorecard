# AGENTS.md: Colorado Compute AI Scorecard

Instructions for coding agents and contributors working in `Colorado-Compute/colorado-compute-ai-scorecard`. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) first.

| Topic | Rule |
| --- | --- |
| Scope | Public sourced scorecard of AI companies. Data and text are `CC0-1.0`; scripts are `CC0-1.0 OR 0BSD` |
| Checks | Run `node scripts/validate.mjs` and `node scripts/build.mjs` after editing `data/scorecard.json`, and commit the updated README outputs |
| Sourcing & Style | Source every score and claim (company filings/terms first, then major outlets). One sentence of 35 words or fewer, roles not personal names, no dashes, stay factual |
| Shipping | Branch off `main`, commit with `git commit -s` (DCO), push, and open a pull request. Never push directly to `main` |
| Security | Never commit secrets or private data. Report vulnerabilities privately via [`SECURITY.md`](SECURITY.md) |
