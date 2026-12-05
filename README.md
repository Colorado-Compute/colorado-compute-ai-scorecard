# AI Power Scorecard

**Who controls AI, and who gets it?**

![Quadrant map of AI companies. Right means more open. Up means more private. The lighter the corner, the better.](assets/map.svg)

Three scores. Each runs from 0 to 100.

| Score | Question | 0 | 100 |
|---|---|---|---|
| **Open** | Can you see it and take it? | Closed weights, closed data | Open weights, open training data, no strings |
| **Private** | Can you run it where no one watches? | Their servers, and they keep what you type | Your own machine, offline |
| **Who decides** | Who can overrule the boss? | One person | Many people |

The map shows the first two. **AI for all** is their average. The total, out of 200, is AI for all plus Who decides.

Live page: [coloradocompute.org/ai-for-all](https://coloradocompute.org/ai-for-all/). How a score is set: [`METHOD.md`](METHOD.md).

## Ranking

<!-- ranking:start -->
_24 companies. Scores as of December 5, 2026._

| Rank | Company | Open | Private | AI for all | Who decides | Total |
|---:|---|---:|---:|---:|---:|---:|
| 1 | Amazon | 70 | 80 | 75 | 65 | **140** |
| 1 | Apple | 25 | 95 | 60 | 80 | **140** |
| 1 | Nvidia | 95 | 85 | 90 | 50 | **140** |
| 4 | AMD | 25 | 90 | 58 | 70 | **128** |
| 5 | Microsoft | 25 | 50 | 38 | 70 | **108** |
| 5 | OpenCode | 85 | 90 | 88 | 20 | **108** |
| 5 | Z.ai | 75 | 80 | 78 | 30 | **108** |
| 8 | Alibaba | 50 | 70 | 60 | 40 | **100** |
| 9 | Mistral | 60 | 80 | 70 | 20 | **90** |
| 10 | DeepSeek | 85 | 80 | 83 | 5 | **88** |
| 11 | Moonshot AI | 65 | 80 | 73 | 10 | **83** |
| 11 | Thinking Machines | 75 | 80 | 78 | 5 | **83** |
| 13 | Broadcom | 5 | 5 | 5 | 75 | **80** |
| 14 | TSMC | 5 | 5 | 5 | 70 | **75** |
| 15 | Crusoe | 10 | 75 | 43 | 30 | **73** |
| 16 | Fireworks AI | 10 | 70 | 40 | 30 | **70** |
| 16 | OpenAI | 30 | 50 | 40 | 30 | **70** |
| 18 | Google | 45 | 60 | 53 | 15 | **68** |
| 19 | Anthropic | 5 | 40 | 23 | 40 | **63** |
| 20 | Cloudflare | 10 | 70 | 40 | 15 | **55** |
| 20 | Meta | 50 | 50 | 50 | 5 | **55** |
| 22 | Oracle | 5 | 10 | 8 | 20 | **28** |
| 23 | ByteDance | 10 | 25 | 18 | 5 | **23** |
| 24 | SpaceX | 10 | 25 | 18 | 2 | **20** |
<!-- ranking:end -->

Every number has one sentence of why and at least one named source. All of it lives in [`data/scorecard.json`](data/scorecard.json).

## Change a score

```mermaid
flowchart LR
  A["Find a source"] --> B["Edit data/scorecard.json"]
  B --> C["Open a pull request"]
  C --> D["Checks run"]
  D --> E["Review"]
  E --> F["Live on the site"]
```

| You have | Do this |
|---|---|
| A source and a better number | Edit the file and open a pull request. [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| A source, no time | [Open a score change issue](../../issues/new?template=score-change.yml) |
| A company we missed | [Open a new company issue](../../issues/new?template=new-company.yml) |

## What is in here

| Path | What it is |
|---|---|
| [`data/scorecard.json`](data/scorecard.json) | Every score, sentence and source. Most changes touch only this file. |
| [`METHOD.md`](METHOD.md) | The key for both scores and the rules for evidence |
| [`scripts/validate.mjs`](scripts/validate.mjs) | Checks the data file |
| [`scripts/build.mjs`](scripts/build.mjs) | Builds the page, the map above and the table above |
| [`src/template.html`](src/template.html) | The standalone page |

## Run it

Needs Node 20 or newer. Nothing to install.

```sh
node scripts/validate.mjs   # check the data
node scripts/build.mjs      # build dist/index.html, the map and the table
```

## Read this before you trust a number

| | |
|---|---|
| Scores are judgments | They follow a written key, and they are open to challenge. |
| An AI drafted the first ones | Claude, made by Anthropic. Discount the Anthropic row and the rows of its rivals. |
| Money ties exist | Several companies here invest in Anthropic or sell to it. |
| This is not advice | Not a rating of safety, product quality or any stock. |

## Who runs it

[Colorado Compute](https://coloradocompute.org). Build the next computers here, for every Coloradan.

Data and text: [CC0 1.0](LICENSE). Scripts: CC0 1.0 or [0BSD](LICENSES/0BSD.txt), your choice.
