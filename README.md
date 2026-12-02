# 1 kg High-Protein Pizza

[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/musemosmouses/protein-pizza/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/musemosmouses/protein-pizza/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

My entry for [Pitch the 1 kg High-Protein Pizza](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0) on [make.fun](https://make.fun/r/w3zshnah) — one short pitch for a 1 kg high-protein pizza recipe, at most 600 characters, with the protein maths shown ingredient by ingredient.

> One kilo of pizza, 180g of protein — and it still eats like pizza. Mix 450g minced chicken with 2 eggs and 50g parmesan, press flat on parchment, bake 20 minutes at 200°C until golden: that's the crust, no flour at all. Top with 150g passata, 150g mozzarella and 100g turkey pepperoni, bake 10 more minutes. The maths: chicken 95g, eggs 12g, parmesan 19g, mozzarella 33g, pepperoni 20g — about 180g protein in the whole kilo, 22g a slice across eight slices. Crisp edges, bubbling cheese, real pizza pull. One tray feeds four, or meal-preps your lunches for the week. Bake it tonight.

(584 characters / 589 bytes, limit 600.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same pitch.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the pitch as a fixed string, checks it is within the
1–600 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the text the judge reads. The recipe
is a chicken-crust pizza — minced chicken, egg and parmesan pressed
flat and baked golden, no flour — grounded in published chicken-crust
recipes (Skinnytaste ~136g protein per pizza, Basics With Bails ~204g);
the per-ingredient numbers add up to about 180g across the whole kilo.

## Links

- Bounty: https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
- make.fun referral: https://make.fun/r/w3zshnah
