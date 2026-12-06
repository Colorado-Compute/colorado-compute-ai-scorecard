# AI Power Scorecard

**Who controls AI, and who gets it?**

![Quadrant map of AI companies. Right means more open. Up means more private. The lighter the corner, the better. The dashed ring at the top right is the goal. Each kind of company has its own shape.](assets/map.svg)

Two scores. Each adds two halves.

| Score | Halves | Out of | Goal |
|---|---|---:|---|
| **Freedom formula** | Open + Private | 200 | Open weights and data, on a machine you own |
| **Who decides** | Votes + Serves | 100 | Many people decide, for everyone |

| Half | Question | Low end | High end |
|---|---|---|---|
| **Open**, 0 to 100 | Can you see it and take it? | Closed weights, closed data | Open weights, open training data, no strings |
| **Private**, 0 to 100 | Can you run it where no one watches? | Their servers, and they keep what you type | Your own machine, offline |
| **Votes**, 0 to 50 | How many people can overrule the boss? | One person | The public |
| **Serves**, 0 to 50 | Who must the company serve? | Its owners | Everyone |

The map shows the freedom formula. Who decides is never added in. Our policy: [open weights and open training data](https://github.com/Colorado-Compute/colorado-compute-policies/blob/main/policies/open_weight_transparency_mandate.md). The Weights and Data columns track it.

Live page: [coloradocompute.org/ai-for-all](https://coloradocompute.org/ai-for-all/). How a score is set: [`METHOD.md`](METHOD.md).

## Freedom formula

<!-- ranking:start -->
_24 companies. Open plus Private, out of 200. Scores as of December 5, 2026. 10 of 24 in Yours, 0 at the goal._

| Rank | Company | Kind | Open | Private | Total | Weights | Data |
|---:|---|---|---:|---:|---:|:---:|:---:|
| 1 | OpenCode | ◆ Tools | 85 | 90 | **175** | · | · |
| 2 | Nvidia | ■ Chip makers | 85 | 85 | **170** | ✓ | ◐ |
| 3 | DeepSeek | ● Model makers | 85 | 80 | **165** | ✓ | ✗ |
| 3 | Thinking Machines | ● Model makers | 85 | 80 | **165** | ✓ | ✗ |
| 5 | Z.ai | ● Model makers | 75 | 80 | **155** | ✓ | ✗ |
| 6 | Amazon | ● Model makers | 70 | 80 | **150** | ✓ | ✗ |
| 7 | Moonshot AI | ● Model makers | 65 | 80 | **145** | ✓ | ✗ |
| 8 | Mistral | ● Model makers | 60 | 80 | **140** | ✓ | ✗ |
| 9 | Alibaba | ● Model makers | 55 | 70 | **125** | ◐ | ✗ |
| 10 | AMD | ■ Chip makers | 30 | 90 | **120** | ✓ | ◐ |
| 10 | Apple | ● Model makers | 25 | 95 | **120** | ◐ | ✗ |
| 10 | Google | ● Model makers | 45 | 75 | **120** | ◐ | ✗ |
| 13 | Meta | ● Model makers | 55 | 50 | **105** | ◐ | ✗ |
| 14 | Microsoft | ● Model makers | 25 | 70 | **95** | ◐ | ✗ |
| 15 | Crusoe | ▲ Clouds | 10 | 75 | **85** | · | · |
| 16 | Cloudflare | ▲ Clouds | 25 | 55 | **80** | ✓ | ✗ |
| 16 | OpenAI | ● Model makers | 30 | 50 | **80** | ◐ | ✗ |
| 18 | ByteDance | ● Model makers | 25 | 50 | **75** | ◐ | ✗ |
| 18 | Oracle | ▲ Clouds | 5 | 70 | **75** | · | · |
| 20 | SpaceX | ● Model makers | 20 | 45 | **65** | ◐ | ✗ |
| 21 | Fireworks AI | ▲ Clouds | 10 | 40 | **50** | · | · |
| 22 | Anthropic | ● Model makers | 5 | 40 | **45** | ✗ | ✗ |
| 23 | Broadcom | ■ Chip makers | 5 | 5 | **10** | · | · |
| 23 | TSMC | ■ Chip makers | 5 | 5 | **10** | · | · |

● Model makers · ■ Chip makers · ▲ Clouds · ◆ Tools. Weights and Data: ✓ open, ◐ partly, ✗ closed, · no model of its own.
<!-- ranking:end -->

## Who decides

<!-- decides:start -->
_Votes plus Serves, out of 100. "?" means who holds the votes is not public._

| Rank | Company | Votes | Serves | Who decides |
|---:|---|---:|---:|---:|
| 1 | Anthropic | 20 | 40 | **60** |
| 1 | OpenAI | 15 | 45 | **60** |
| 3 | Apple | 40 | 5 | **45** |
| 4 | Broadcom | 38 | 5 | **43** |
| 5 | AMD | 35 | 5 | **40** |
| 5 | Microsoft | 35 | 5 | **40** |
| 5 | TSMC | 35 | 5 | **40** |
| 8 | Amazon | 33 | 5 | **38** |
| 8 | Nvidia | 33 | 5 | **38** |
| 10 | Alibaba | 20 | 5 | **25** |
| 11 | Z.ai | 15 | 5 | **20** |
| 12 | Mistral | 10 | 5 | **15** |
| 13 | Cloudflare | 8 | 5 | **13** |
| 13 | Google | 8 | 5 | **13** |
| 15 | Oracle | 5 | 5 | **10** |
| 16 | DeepSeek | 3 | 5 | **8** |
| 16 | Meta | 3 | 5 | **8** |
| 16 | Thinking Machines | 3 | 5 | **8** |
| 19 | SpaceX | 1 | 5 | **6** |
| ? | ByteDance | ? | 5 | **?** |
| ? | Crusoe | ? | 5 | **?** |
| ? | Fireworks AI | ? | 5 | **?** |
| ? | Moonshot AI | ? | 5 | **?** |
| ? | OpenCode | ? | 5 | **?** |
<!-- decides:end -->

## Our ties

<!-- ties:start -->
| Company | Our tie |
|---|---|
| Crusoe | We paid it for GPUs, and we ask the state to pick it. |
| Cloudflare | Our website runs on it. |
| Microsoft | Our code lives on its GitHub. |
| Anthropic | Its Claude drafted the first scores. |
<!-- ties:end -->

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
