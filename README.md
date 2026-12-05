# AI Power Scorecard

**Who controls AI, and who gets it?**

![Quadrant map of AI companies. Right means more open. Up means more private. The lighter the corner, the better.](assets/map.svg)

Three scores. Each runs from 0 to 100.

| Score | Question | 0 | 100 |
|---|---|---|---|
| **Open** | Can you see it and take it? | Closed weights, closed data | Open weights, open training data, no strings |
| **Private** | Can you run it where no one watches? | Their servers, and they keep what you type | Your own machine, offline |
| **Who decides** | Who can overrule the boss? | One person | Many people |

The map shows the first two. Added together, out of 200, they are **AI for all**. Who decides is ranked on its own and is not added in.

Live page: [coloradocompute.org/ai-for-all](https://coloradocompute.org/ai-for-all/). How a score is set: [`METHOD.md`](METHOD.md).

## AI for all

<!-- ranking:start -->
_24 companies. Open plus Private, out of 200. Scores as of December 5, 2026._

| Rank | Company | Open | Private | Total |
|---:|---|---:|---:|---:|
| 1 | OpenCode | 85 | 90 | **175** |
| 2 | Nvidia | 85 | 85 | **170** |
| 3 | DeepSeek | 85 | 80 | **165** |
| 3 | Thinking Machines | 85 | 80 | **165** |
| 5 | Z.ai | 75 | 80 | **155** |
| 6 | Amazon | 70 | 80 | **150** |
| 7 | Moonshot AI | 65 | 80 | **145** |
| 8 | Mistral | 60 | 80 | **140** |
| 9 | Alibaba | 55 | 70 | **125** |
| 10 | AMD | 30 | 90 | **120** |
| 10 | Apple | 25 | 95 | **120** |
| 10 | Google | 45 | 75 | **120** |
| 13 | Meta | 55 | 50 | **105** |
| 14 | Microsoft | 25 | 70 | **95** |
| 15 | Crusoe | 10 | 75 | **85** |
| 16 | Cloudflare | 25 | 55 | **80** |
| 16 | OpenAI | 30 | 50 | **80** |
| 18 | ByteDance | 25 | 50 | **75** |
| 18 | Oracle | 5 | 70 | **75** |
| 20 | SpaceX | 20 | 45 | **65** |
| 21 | Fireworks AI | 10 | 40 | **50** |
| 22 | Anthropic | 5 | 40 | **45** |
| 23 | Broadcom | 5 | 5 | **10** |
| 23 | TSMC | 5 | 5 | **10** |
<!-- ranking:end -->

## Who decides

<!-- decides:start -->
| Rank | Company | Who decides |
|---:|---|---:|
| 1 | Apple | **80** |
| 2 | Broadcom | **75** |
| 3 | AMD | **70** |
| 3 | Microsoft | **70** |
| 3 | TSMC | **70** |
| 6 | Amazon | **65** |
| 6 | Nvidia | **65** |
| 8 | Alibaba | **40** |
| 8 | Anthropic | **40** |
| 10 | Crusoe | **30** |
| 10 | Fireworks AI | **30** |
| 10 | OpenAI | **30** |
| 10 | Z.ai | **30** |
| 14 | Mistral | **20** |
| 14 | OpenCode | **20** |
| 14 | Oracle | **20** |
| 17 | Cloudflare | **15** |
| 17 | Google | **15** |
| 19 | Moonshot AI | **10** |
| 20 | ByteDance | **5** |
| 20 | DeepSeek | **5** |
| 20 | Meta | **5** |
| 20 | Thinking Machines | **5** |
| 24 | SpaceX | **2** |
<!-- decides:end -->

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
