# Contributing

Anyone can propose a change. You need a source.

## Change a score or a sentence

1. Open [`data/scorecard.json`](data/scorecard.json) and find the company.
2. Change the number, the sentence, or both.
3. Add your source under `sources`, with `publisher`, `title`, `date` and `url`.
4. Run the checks.
5. Open a pull request. Say what changed and why in one or two lines.

```sh
node scripts/validate.mjs
node scripts/build.mjs
```

The build updates the map and the table in the README. Commit those too.

## Add a company

Copy an existing entry and fill in every field.

| Field | What goes in it |
|---|---|
| `id` | Lowercase letters and digits. Never changes. |
| `name` | The name people use |
| `color` | One brand color as hex. No logos. |
| `kind` | `maker`, `chips`, `cloud` or `tools`. See Kinds in [`METHOD.md`](METHOD.md) |
| `open`, `private` | Whole numbers, 0 to 100, inside a band in [`METHOD.md`](METHOD.md) |
| `votes`, `serves` | Whole numbers, 0 to 50, inside a band. `votes` is `null` when who holds the votes is not public |
| `weights`, `training_data` | `"yes"`, `"partly"` or `"no"`. `null` when it has no model of its own |
| `mission` | One sentence. What the company is trying to do. |
| `open_why`, `private_why`, `votes_why`, `serves_why` | One sentence each. Facts from your sources. |
| `sources` | At least one per score, and one per tick that is not `null` |

## The rules

| Rule | Detail |
|---|---|
| Source every claim | Company filings and terms first, then major news outlets |
| One sentence, 35 words or fewer | The checker enforces it |
| Roles, not names | "Its founder", not the person's name |
| No dashes | Commas and periods only |
| Stay factual | No adjectives about people. No predictions. |
| No secrets or private data | See [`SECURITY.md`](SECURITY.md) |

## How review works

A maintainer checks the source, the band and the sentence. If the source supports the change, it merges. If two good sources disagree, the sentence says so.

Company staff are welcome. Say who you work for in the pull request.

## License

Your contribution goes out under CC0 1.0 for data and text, and CC0 1.0 or 0BSD for scripts. Be kind: [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
