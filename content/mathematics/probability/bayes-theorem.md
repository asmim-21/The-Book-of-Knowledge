---
title: Bayes' theorem
summary: The rule for updating beliefs in light of evidence — and the centre of a long debate about what probability means.
order: 2
---

**Bayes' theorem** tells you how to revise the probability of a hypothesis when new evidence arrives.

## The rule

In words: the probability of a hypothesis given the evidence equals the probability of the evidence given the hypothesis, multiplied by the prior probability of the hypothesis, divided by the overall probability of the evidence. In symbols, P(H | E) = P(E | H) × P(H) / P(E).

- The **prior**, P(H), is how plausible the hypothesis was beforehand.
- The **likelihood**, P(E | H), is how well the hypothesis predicts the evidence.
- The **posterior**, P(H | E), is the updated belief.

## A concrete example

A disease affects 1 in 1,000 people. A test detects it 99 per cent of the time and gives a false positive 1 per cent of the time. You test positive. Out of 100,000 people, about 100 have the disease and 99 of them test positive; of the 99,900 healthy people, about 999 also test positive. So only 99 of roughly 1,098 positives are real — about 9 per cent. The low **base rate** dominates, which is why doctors confirm surprising results with second tests.

## History

**Thomas Bayes** (c. 1701–1761), an English Presbyterian minister, worked out a version for inferring an unknown proportion from observed data. His friend **Richard Price** found the essay among his papers and had it published in the Royal Society's *Philosophical Transactions* in 1763. **Pierre-Simon Laplace** independently developed the idea far more generally from 1774, calling it **inverse probability**, and used it on problems from astronomy to the ratio of boys to girls born in Paris.

## The great debate

In the twentieth century **Ronald Fisher** and other **frequentists** rejected Bayesian methods because priors seemed subjective. Defenders such as **Frank Ramsey**, **Bruno de Finetti**, **Harold Jeffreys** and **Leonard Savage** argued that probability simply *is* coherent degree of belief. Bayesian reasoning quietly helped **Alan Turing** break German naval Enigma traffic at Bletchley Park, and since cheap computing made it practical in the 1990s it has spread through spam filters, medical diagnosis, search-and-rescue and machine learning.

## Threads

- [[neuroscience]] — Predictive-processing theories model the brain as constantly updating Bayesian predictions about its senses.
- [[philosophy-of-science]] — Bayesian confirmation theory treats scientific evidence as raising or lowering the probability of hypotheses.
- [[computability]] — Turing's codebreaking at Bletchley Park used Bayesian weighing of evidence, measured in units he called "bans".
- [[significance-testing]] — Frequentist significance testing was developed partly as an alternative to Bayesian priors.
