---
title: Kolmogorov's axioms
summary: The 1933 foundation that turned probability from a collection of gambling rules into a rigorous branch of pure mathematics.
order: 5
---

For nearly three centuries probability was useful but logically loose. Its basic notion — "equally likely cases" — was circular, and paradoxes arose whenever infinitely many outcomes were involved. In 1900 **David Hilbert**, listing the great open problems of mathematics, included in his **sixth problem** a call to put probability on axioms. The Soviet mathematician **Andrey Kolmogorov** (1903–1987) answered in a short German monograph, *Grundbegriffe der Wahrscheinlichkeitsrechnung* (*Foundations of the Theory of Probability*, 1933).

## The axioms

Kolmogorov starts with a **sample space**, Ω, the set of all possible outcomes, and a collection of subsets of it called **events**. A probability, P, assigns each event a number such that:

1. **Non-negativity:** every event has probability zero or greater.
2. **Normalisation:** the whole sample space has probability 1 — something must happen.
3. **Countable additivity:** for any sequence of events that cannot happen together, the probability that one of them happens is the sum of their probabilities.

Everything else — conditional probability, independence, expected value, the laws of large numbers — is then defined or proved from these.

## The key move: measure theory

Kolmogorov's insight was that probability is a special case of **measure theory**, the branch of analysis created by **Émile Borel** and **Henri Lebesgue** around 1900 to measure length, area and volume for very complicated sets. Probability becomes "measure with total size 1". The collection of allowed events forms a **σ-algebra**, a technical device that avoids paradoxical sets which cannot consistently be given any size. A **random variable** is a *measurable function* and an **expected value** is a *Lebesgue integral*.

## Example

Choose a point at random on a line segment of length 1. Any single point has probability 0, yet some point is always chosen. Classical "count the cases" reasoning cannot handle this; measure theory handles it naturally, assigning the interval from 0.2 to 0.5 probability 0.3.

## What it does not settle

The axioms say how probabilities behave, not what they *are*. Frequentists, Bayesians and others all accept them while disagreeing about interpretation. Kolmogorov himself later developed **algorithmic complexity** (1960s), defining randomness through the length of the shortest program that can produce a string.

## Threads

- [[set-theory]] — Countable additivity and measure theory depend on Cantor's distinction between countable and uncountable infinities.
- [[algorithms]] — Kolmogorov complexity defines a string as random if no program much shorter than it can produce it.
- [[philosophy-of-science]] — Because the axioms leave open what probability means, philosophers still debate frequency, propensity and belief interpretations.
