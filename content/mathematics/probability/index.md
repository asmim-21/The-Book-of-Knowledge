---
title: Probability & statistics
summary: Reasoning about chance and uncertainty — Pascal, Fermat, Bayes and modern data science.
order: 4
---

**Probability** is the mathematics of uncertainty: it assigns numbers between 0 (impossible) and 1 (certain) to events and gives rules for combining them. **Statistics** runs the other way. It starts from messy data — survey answers, clinical trial results, measurements with errors — and asks what can reasonably be concluded about the world that produced them. Together they are the toolkit for every field that must decide under uncertainty, from medicine and insurance to physics, psychology and artificial intelligence.

## Who and when

### Before the theory

People have gambled with dice and knucklebones for thousands of years, yet a mathematics of chance arrived surprisingly late. Some of its ingredients came earlier and from many places:

- **Combinatorics in India.** The prosodist **Pingala** (*Chandaḥśāstra*, roughly the last centuries BCE) counted the possible patterns of long and short syllables in verse; his tenth-century commentator **Halāyudha** describes the triangular array of numbers (the *meru-prastāra*) later known in Europe as Pascal's triangle. The same triangle appears in the work of **al-Karajī** (c. 1000) in Baghdad, was described by **Jia Xian** in eleventh-century China, and was printed by **Yang Hui** in 1261.
- **Statistical inference in Baghdad.** **Al-Kindī** (c. 801–873) wrote a manuscript on deciphering secret messages that describes **frequency analysis**: count how often each letter appears in a coded text and compare with the known frequencies of the language. It is the earliest known description of inference from frequency data.
- **Renaissance gambling.** The Italian physician-gambler **Gerolamo Cardano** wrote *Liber de ludo aleae* (*The Book on Games of Chance*) in the mid-1500s; it was published only in 1663, and it already counted equally likely outcomes of dice.

### The founding moment

Probability as a discipline is usually dated to 1654, when **Blaise Pascal** and **Pierre de Fermat** exchanged letters on the **problem of points**: how to divide the stakes fairly when a game is interrupted ([[pascal]]). **Christiaan Huygens** turned their ideas into the first printed textbook, *De ratiociniis in ludo aleae* (1657). In 1662 **John Graunt** analysed London's weekly *Bills of Mortality* — the birth of demography and statistics — and in 1693 **Edmond Halley** built a life table from records in Breslau, the basis of pricing life annuities.

### The classical age

- **Jakob Bernoulli**'s *Ars Conjectandi* (published 1713) proved the first **law of large numbers** ([[law-of-large-numbers]]).
- **Abraham de Moivre**'s *The Doctrine of Chances* (1718) and his 1733 discovery of the bell-shaped curve.
- **Thomas Bayes**'s essay, published posthumously by **Richard Price** in 1763, on reasoning backwards from evidence to causes ([[bayes-theorem]]).
- **Pierre-Simon Laplace**'s *Théorie analytique des probabilités* (1812) gathered everything into a grand system; **Carl Friedrich Gauss** and **Adrien-Marie Legendre** developed the **method of least squares** (published 1805–09) for fitting data with errors.

### Modern statistics and rigorous probability

In the nineteenth century **Adolphe Quetelet** applied the bell curve to human traits and coined the "average man" (*l'homme moyen*); **Francis Galton** introduced **regression** and **correlation**; and **Karl Pearson** created the chi-squared test (1900). **William Sealy Gosset**, a brewer at Guinness writing as "Student", devised the t-test for small samples (1908). **Ronald Fisher** founded modern experimental design and significance testing in the 1920s–30s, while **Jerzy Neyman** and **Egon Pearson** developed hypothesis testing with error rates ([[significance-testing]]). In 1933 **Andrey Kolmogorov** gave probability its axioms ([[kolmogorov-axioms]]).

## The core idea

There are two ways of thinking about what a probability *is*, and the tension between them runs through the whole subject.

- **Frequentist:** probability is the long-run proportion of times an event happens in repeated trials. A fair coin lands heads with probability 0.5 because, over thousands of tosses, about half are heads.
- **Bayesian:** probability is a degree of belief, updated by evidence. "There is a 70 per cent chance of rain tomorrow" describes confidence about a one-off event that cannot be repeated.

Both camps accept the same mathematical rules; they disagree about interpretation and about which methods of inference are legitimate.

## How it works

### Basic rules

- The probability of something *not* happening is 1 minus the probability it happens.
- For **independent** events, multiply: two sixes in a row on a fair die has probability 1/6 × 1/6 = 1/36.
- For **mutually exclusive** events, add: rolling a 1 or a 2 has probability 2/6.
- **Conditional probability**, P(A | B), is the chance of A given that B has happened — the key to Bayes' theorem.

### Random variables and distributions

A **random variable** is a quantity whose value depends on chance, such as the number of heads in ten tosses. Its **distribution** describes how likely each value is. Famous ones include the **binomial** (counts of successes), the **Poisson** (counts of rare events, such as Siméon Denis Poisson's study of wrongful convictions, 1837, or the classic data on Prussian cavalrymen killed by horse kicks), and the **normal** or **Gaussian** bell curve. The **expected value** is the long-run average; the **variance** and **standard deviation** measure spread.

### From samples to populations

Statistics infers properties of a whole **population** from a **sample**. Good inference requires **random sampling** and, in experiments, **randomisation** — assigning treatments by chance so that hidden differences even out. Results are reported with **confidence intervals** and tested with **hypothesis tests**.

### Simulation

Since the 1940s, when **Stanisław Ulam** and **John von Neumann** at Los Alamos developed **Monte Carlo methods**, many probability problems have been solved by simulating thousands of random trials on a computer. **Andrey Markov**'s chains (1906) — sequences in which each step depends only on the last — now power everything from weather simulation to Google's original PageRank.

## Key arguments and examples

- **The birthday problem.** In a room of just 23 people, the chance that two share a birthday is just over 50 per cent — far higher than intuition suggests.
- **The Monty Hall problem.** Popularised by Marilyn vos Savant in 1990: switching doors wins two-thirds of the time, a result many professional mathematicians initially refused to accept.
- **The gambler's fallacy.** After five reds in roulette, black is *not* "due"; independent spins have no memory.
- **Base-rate neglect.** A test that is 99 per cent accurate for a rare disease still produces mostly false positives, as Bayes' theorem shows.

## Key terms

- **Sample space** — the set of all possible outcomes.
- **Event** — a set of outcomes to which a probability is assigned.
- **Independence** — when one event's occurrence does not change another's probability.
- **Expected value** — the probability-weighted average outcome.
- **Distribution** — the pattern of probabilities across a random variable's possible values.
- **Standard deviation** — a measure of how spread out values are around the mean.
- **Correlation** — a measure of how two variables move together, which does not by itself show causation.
- **p-value** — the probability of data at least as extreme as observed, assuming no real effect.
- **Prior and posterior** — in Bayesian reasoning, belief before and after seeing evidence.

## Criticisms and debates

- **Interpretation.** The frequentist–Bayesian argument continues, though many working statisticians now use both pragmatically.
- **Misuse of significance.** The **replication crisis** of the 2010s revealed that many published findings, especially in psychology and biomedicine, failed to reproduce, partly because of over-reliance on p-values below 0.05.
- **A troubled history.** Galton, Karl Pearson and Fisher were all prominent supporters of **eugenics**, and some early statistical tools were developed partly to study human heredity for that purpose. Modern statistics keeps the methods but has had to reckon with that history; University College London, for instance, renamed buildings and lecture theatres named after them in 2020.
- **Correlation and causation.** Statistical association alone cannot show cause; the modern **causal inference** movement (notably **Judea Pearl**'s work) aims to make causal reasoning mathematically precise.

## Legacy and why it matters now

Probability turned uncertainty from fate into something calculable. It underpins insurance and finance, opinion polls and census estimates, quality control in factories, weather forecasting, and the randomised controlled trials by which medicines are approved. It is built into the foundations of physics — statistical mechanics explains heat through the behaviour of countless molecules, and quantum mechanics predicts only probabilities. And modern machine learning is, in large part, statistics at enormous scale. Learning to think in probabilities — weighing base rates, expecting variation, updating on evidence — is one of the most useful habits of mind the book has to offer.

## Threads

- [[quantum-mechanics]] — Quantum mechanics only predicts probabilities — Einstein objected that God 'does not play dice'.
- [[cognitive-biases]] — Kahneman and Tversky showed humans are poor intuitive statisticians.
- [[artificial-intelligence]] — Machine learning is statistics at scale: models learn probabilities from data.
- [[evidence-based-medicine]] — Randomised controlled trials rest on statistics.
- [[genetics]] — Mendel's ratios were statistical, and Fisher's mathematics reconciled Mendelian genetics with Darwinian evolution.
- [[information-theory]] — Shannon defined information in terms of probability: the less likely a message, the more information it carries.
- [[game-theory]] — Game theory builds on expected value, and mixed strategies are choices made by deliberate randomisation.
