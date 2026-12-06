# Method

Two scores. Each adds two halves.

```mermaid
flowchart LR
  Q1["Can you see it and take it?"] --> S1["Open, 0 to 100"]
  Q2["Can you run it where no one watches?"] --> S2["Private, 0 to 100"]
  S1 --> A["Freedom formula, 0 to 200"]
  S2 --> A
  Q3["How many people can overrule the boss?"] --> S3["Votes, 0 to 50"]
  Q4["Who must the company serve?"] --> S4["Serves, 0 to 50"]
  S3 --> B["Who decides, 0 to 100"]
  S4 --> B
```

## Kinds

| Shape | Kind | What it sells |
|---|---|---|
| ● | Model makers | AI models |
| ■ | Chip makers | The chips that run models |
| ▲ | Clouds | Rented computers that run models |
| ◆ | Tools | Software for building with models |

Each company has one kind, its shape on the map. The ranking can show one kind at a time.

A company with two lines of business takes the kind of the products its Open and Private scores rest on. When the two differ, the Private one decides.

## Policy ticks

Our policy: open weights and open training data. Two ticks show where each company stands.

| Tick | ✓ | ◐ | ✗ |
|---|---|---|---|
| Weights | Its newest flagship weights download | Some models open, the newest closed | None open |
| Training data | All of it published | Some of it published | None published |

A company with no model of its own shows "·". Each tick needs a source, like a score.

## Open

Can you see the model and take it with you?

| Score | What it means |
|---|---|
| 0 to 10 | Closed, or nothing of its own to download |
| 15 to 30 | Small open models or open tools, main product closed |
| 40 to 55 | Strong open models, newest one closed |
| 60 to 75 | Flagship weights open, with strings |
| 80 to 85 | Flagship weights open, no strings |
| 90 to 100 | Weights, training data and code all open |

Evidence that counts: published weights, the license terms, and whether the training data and code are published too. Open training data is rare, so it earns the top band.

A company with no model of its own is scored on the AI software it makes.

## Private

Can you run it where no one else can watch?

| Score | What it means |
|---|---|
| 0 to 10 | Not offered to the public |
| 20 to 30 | Their servers only, and they keep or use what you type |
| 35 to 45 | Their servers only, but you can opt out or pay for no retention |
| 50 to 65 | Hosted main product, plus a smaller model you can run yourself |
| 70 to 80 | Open weights, or a private cloud anyone can rent |
| 85 to 100 | Runs on a machine you own, offline |

The ladder, best first:

| Rung | Example of evidence |
|---|---|
| 1. A laptop or desktop you own | The model or chip runs offline on consumer hardware |
| 2. GPUs you own | Weights you can download, chips you can buy |
| 3. A private GPU you rent | Hourly rental, security audits, no training on your data |
| 4. A hosted service with zero retention | A written promise not to store or train on what you send |
| 5. A hosted service that keeps your data | Default retention, human review or ad targeting |

Chip makers and clouds are scored on the means they give people to run a model in private, even when the model is not theirs.

## The four corners of the map

| Corner | Name | Meaning |
|---|---|---|
| Top right | **Yours** | Open, and you can run it in private |
| Top left | **Sealed** | Private, but not open |
| Bottom left | **Locked** | Closed, and on their servers |
| Bottom right | **Exposed** | Open, but not private. No one yet, because open weights can always be run in private. |

**The goal** is the top band of both: Open 90 or more, Private 85 or more. A dashed ring marks it at the top right corner.

## Who decides

Two halves, 50 points each.

### Votes

How many people can overrule or replace the person in charge?

| Score | What it means |
|---|---|
| 0 to 5 | One person holds the votes |
| 8 to 10 | Two or three founders hold them |
| 15 to 20 | A small inside group steers the board |
| 25 | No owner, but the boss is hard to replace |
| 33 to 40 | Widely held, and the board can replace the boss |
| 43 to 50 | Members or the public elect the board |

Evidence that counts: share classes, voting power, who names the board, whether the chair and the chief executive are one person, and what the board has done.

**"?"** when who holds the votes is not public. Who decides is then "?" too, and the company sorts last.

### Serves

Who must the company serve, by its charter and by who names its board?

| Score | What it means |
|---|---|
| 0 to 10 | Its owners only |
| 25 to 35 | A public purpose in its charter, enforced by its owners |
| 40 to 45 | A public purpose enforced from outside, by a trust or nonprofit that names the board |
| 50 | No owners, so it serves its members or the public |

Evidence that counts: the charter, public benefit status, and who names the board. Public pledges do not count, because they bind no one.

## The two rankings

| Ranking | How it is made | Goal |
|---|---|---:|
| Freedom formula | Open plus Private | 200 |
| Who decides | Votes plus Serves | 100 |

The two are never added together.

## Our ties

Colorado Compute's own ties to scored companies live in `ties` in [`data/scorecard.json`](data/scorecard.json). The page and the README show them.

## Rules for every score

| Rule | Why |
|---|---|
| Pick a number inside a band | A score between bands means the key needs work first |
| One sentence of why, 35 words or fewer | Anyone should be able to read it in ten seconds |
| At least one named source with a link | No source, no score |
| Prefer the company's own filings and terms | Then major news outlets. Skip anonymous posts. |
| Name roles, not people | "Its founder", "its chief executive". This scores structures. |
| No dashes | Use a comma or a period |
| Date matters | When a fact changes, the score changes |
| Unknown is "?" | Never a guess. Only Votes may be unknown. |

## What a score is not

It is not a rating of safety, product quality, ethics or any stock. A low score does not mean a bad company. It means power or access is concentrated today.

## Changing the method

Open an issue first. A change to a band moves many companies at once, so it needs discussion before a pull request.

| Date | Change | Issue |
|---|---|---|
| 2026-12-05 | Kinds, policy ticks, "?" for unknown votes, Who decides in two halves, "AI for all" renamed the freedom formula | [#1](../../issues/1) |
