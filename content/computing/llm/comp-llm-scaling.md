---
title: Scaling laws and compute
summary: The discovery that language models improve predictably as they get bigger, see more data and use more computation.
order: 3
---

**Scaling laws** are empirical regularities showing that a language model's performance — measured by its **loss**, the average cross-entropy of its next-token predictions — improves smoothly and predictably as three quantities increase: the number of **parameters**, the amount of training **data** (tokens) and the training **compute** (the number of arithmetic operations, measured in **FLOPs**). They turned building AI from an art into something closer to engineering, and justified the enormous investments behind modern models.

## Who and when

Researchers at Baidu (Joel Hestness and colleagues, 2017) found power-law relationships between data and error across several tasks. The landmark paper was **Jared Kaplan** and colleagues' "Scaling Laws for Neural Language Models" (OpenAI, 2020), which showed that loss falls as a **power law** in each factor across many orders of magnitude, provided the others are not bottlenecks.

In 2022, **Jordan Hoffmann** and colleagues at DeepMind published the "**Chinchilla**" paper, which found that most large models were **under-trained**: for a fixed compute budget, parameters and training tokens should be scaled roughly equally, at about twenty tokens per parameter. Their 70-billion-parameter Chinchilla, trained on 1.4 trillion tokens, outperformed much larger models.

## How it works

A power law means each tenfold increase in compute buys a roughly constant improvement in loss. Because the curves are smooth, labs can train small models, fit the curve and **predict** how a much larger model will perform before spending hundreds of millions of dollars. Training compute for the largest models has grown several-fold per year in the 2010s and 2020s.

## A concrete example

GPT-2 (2019) had 1.5 billion parameters; GPT-3 (2020) had 175 billion. The jump brought in-context learning that GPT-2 barely showed. Since then labs have scaled along new axes: more and better data, longer training, and **test-time compute** — letting models "think" longer, generating extended reasoning before answering, which shows its own scaling trends.

## Debates

- **Will it continue?** High-quality human-written text is finite, prompting work on **synthetic data**. Some argue scaling alone will lead to general intelligence; others, such as Gary Marcus and Yann LeCun, argue that new architectures or ideas are needed.
- **Loss versus abilities** — smooth improvements in loss do not straightforwardly predict when specific skills appear.
- **Costs** — scaling demands vast data centres, electricity, water and chips, raising environmental concerns and concentrating power in a few firms.
- **Efficiency** — models such as DeepSeek's V3 and R1 (late 2024–early 2025) achieved strong results at reported training costs far lower than rivals, suggesting algorithmic efficiency matters as much as raw scale.

## Threads

- [[supplydemand]] — Soaring demand for AI training compute has driven chip prices, data-centre construction and electricity markets.
- [[comp-algo-complexity]] — Scaling laws are complexity curves of a new kind, relating resources spent to quality achieved.
