# Method

Three questions. One number each.

```mermaid
flowchart LR
  Q1["Can you see it and take it?"] --> S1["Open, 0 to 100"]
  Q2["Can you run it where no one watches?"] --> S2["Private, 0 to 100"]
  S1 --> A["AI for all, 0 to 200"]
  S2 --> A
  Q3["Who can overrule the boss?"] --> S3["Who decides, 0 to 100, ranked on its own"]
```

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

## Who decides

Who can overrule or replace the person in charge?

| Score | What it means |
|---|---|
| 0 to 10 | One person holds the votes |
| 15 to 20 | Two or three founders hold them |
| 30 to 40 | A small inside group steers the board |
| 50 | No owner, but the boss is hard to replace |
| 65 to 80 | Widely held, and the board can replace the boss |
| 85 to 100 | Nobody yet |

Evidence that counts: share classes, voting power, who names the board, whether the chair and the chief executive are one person, and what the board has done.

## The two rankings

| Ranking | How it is made |
|---|---|
| AI for all | Open plus Private. The goal is 200. |
| Who decides | Its own score, ranked on its own. It is not added in. |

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

## What a score is not

It is not a rating of safety, product quality, ethics or any stock. A low score does not mean a bad company. It means power or access is concentrated today.

## Changing the method

Open an issue first. A change to a band moves many companies at once, so it needs discussion before a pull request.
