---
title: Algorithmic bias
summary: How systems trained on an unequal world learn to treat people unequally — from COMPAS and Gender Shades to health-care algorithms.
order: 1
---

**Algorithmic bias** refers to systematic and unfair differences in how an automated system treats people, typically disadvantaging groups defined by race, gender, age, disability, class or other characteristics. It rarely arises because a programmer intends to discriminate. Instead, it enters through **data**, **design choices** and the **context** in which a system is used.

## How it arises

- **Historical bias** — the data faithfully records an unjust world. A hiring model trained on a company's past hires learns to prefer the kind of people it hired before.
- **Representation bias** — some groups are under-represented in the training data, so the system works worse for them.
- **Measurement bias** — the thing measured is a poor **proxy** for the thing that matters, such as using arrests as a stand-in for crime.
- **Feedback loops** — a system's decisions shape the data it later learns from.

## Concrete examples

- **COMPAS** — in 2016 the newsroom **ProPublica** (Julia Angwin and colleagues) analysed a risk-assessment tool used in Broward County, Florida, and reported that Black defendants who did not reoffend were almost twice as likely as white defendants to be labelled high-risk. The vendor, Northpointe, replied that its scores were equally **calibrated** for both groups — a dispute that led directly to the fairness impossibility results (see [[fairness-definitions]]).
- **Gender Shades** — **Joy Buolamwini** and **Timnit Gebru** (2018) tested commercial facial-analysis systems from IBM, Microsoft and Face++ and found error rates in gender classification of under 1 per cent for lighter-skinned men but up to about 35 per cent for darker-skinned women, reflecting unrepresentative training data. The companies subsequently improved their systems.
- **Health care** — **Ziad Obermeyer** and colleagues (*Science*, 2019) found that an algorithm used to allocate extra care to millions of US patients used past **health-care costs** as a proxy for health need. Because less money had historically been spent on Black patients with the same level of illness, the algorithm systematically underestimated their needs.
- **Language technology** — word embeddings and language models absorb stereotypes linking professions to genders and religions to violence.

## Who argued about it

Sociologists and legal scholars, including **Ruha Benjamin**, **Safiya Umoja Noble** and **Virginia Eubanks** (*Automating Inequality*, 2018), argue that bias is not a technical glitch but a reflection of social structures, and that "debiasing" can distract from whether a system should exist. Engineers counter that algorithms, unlike human decision-makers, can at least be audited and corrected.

## Where it shows up today

Bias **audits** are now required in some places, such as New York City's 2023 rules on automated hiring tools, and the EU AI Act imposes data-quality obligations on high-risk systems.

## Threads

- [[cognitive-biases]] — Algorithmic bias often encodes human cognitive and social biases present in the data and in designers' choices.
- [[conflict-theory]] — Conflict theorists see biased algorithms as tools that reproduce existing hierarchies of power.
- [[tokens]] — Word embeddings provided some of the first measurable evidence of bias absorbed from text.
