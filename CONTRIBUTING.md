# Contribution guidelines

Thanks for helping the FLOP community find good resources. You can open an issue with the form, or send a pull request.

## What belongs here

- It is about FLOP Network, Flop Labs or Technocore.
- It works today, and has a public page or README that explains what it does.
- It is useful to someone other than its author.
- It says it is unofficial if it is not made by Flop Labs.

## What does not

- Anything that asks for a seed phrase, recovery phrase or raw private key, including through an environment variable.
- Tools whose main purpose is farming vouchers or the airdrop, or running many wallets as one participant.
- Token sales, price pages, referral links and giveaways.
- Sites that imitate Flop Labs or use a lookalike domain.
- Closed-source binaries that handle keys.

## Entry format

```markdown
- [Name](https://example.com) - What it does, in one sentence.
```

1. Add one resource per pull request.
2. Put it in the section that fits best, in alphabetical order. Only Official Resources and SDKs and CLI use a different order.
3. Keep the description short, factual and free of marketing words. Start with a capital letter and end with a period.
4. Start official entries with "Official" when the section mixes official and community work.
5. If the operator has an interest the reader should know about, say so. Example: "Run by a miner operator."
6. If it is not in English, or also comes in other languages, name them.

Check your change with Node.js 22 or newer. There is nothing to install.

```bash
node scripts/lint.mjs
node scripts/check-links.mjs
```

## Public RPC endpoints

An endpoint can be added to the table once it serves the testnet genesis hash, accepts WebSocket connections without a key, and names its operator.

## Removing an entry

Open an issue if an entry is broken, abandoned, misleading or unsafe. Dead links can be removed with a pull request directly. Unsafe entries are removed first and discussed afterwards.

## Disclosure

The list is maintained by Spider Node. Its own projects follow the same rules and the same order as everyone else's.
