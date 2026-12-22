---
title: The second theorem and Hilbert's programme
summary: No consistent system strong enough for arithmetic can prove its own consistency — the blow to Hilbert's dream.
order: 2
---

The **second incompleteness theorem** says that a consistent formal system able to express arithmetic cannot prove the statement "this system is consistent" (usually written Con(S)). Gödel sketched it in his 1931 paper; John von Neumann independently saw the consequence after hearing the first theorem in Königsberg in 1930.

## How it works

The proof of the first theorem shows: *if the system is consistent, then G is not provable*. Because Gödel numbering lets the system talk about its own proofs, that whole argument can be carried out **inside** the system, giving a formal proof of "Con(S) → G". Now suppose the system could prove Con(S). Then by simple logic it would prove G — which the first theorem rules out. So Con(S) is unprovable. The detailed conditions a provability predicate must satisfy for this to work were later laid down as the **Hilbert–Bernays–Löb derivability conditions**.

## Why it hurt Hilbert

**Hilbert's programme**, developed with Paul Bernays in the 1920s, aimed to prove mathematics safe from contradiction using only **finitary** methods — concrete reasoning about finite strings of symbols, which even sceptics such as the intuitionist L. E. J. Brouwer would accept. Those methods are themselves part of arithmetic. If arithmetic cannot prove its own consistency, a weaker part of it certainly cannot. The hoped-for absolute guarantee was out of reach.

## Gentzen's answer

In 1936 **Gerhard Gentzen** proved the consistency of Peano arithmetic, but by using **transfinite induction** up to the ordinal **ε₀** — a principle not available in PA. This began **ordinal analysis**, which measures the strength of theories by the ordinals needed to prove them consistent. Some logicians, such as those pursuing **reverse mathematics** (Harvey Friedman, Stephen Simpson), see this as a "partial realisation" of Hilbert's goals: we can locate exactly what each part of mathematics needs.

## Where it shows up

The theorem implies that a system proving its own consistency is actually inconsistent — a useful warning sign. It also means we always trust our foundations, such as ZFC set theory, on grounds lying outside them: experience, intuition, or a stronger theory whose consistency is in turn unproved.

## Threads

- [[synthetic-a-priori]] — Kant took mathematics as certain a priori knowledge; the second theorem shows its consistency cannot be certified from within.
- [[enlightenment]] — Hilbert's programme carried the Enlightenment hope of total rational certainty, which Gödel showed unattainable.
- [[entscheidungsproblem]] — Turing's analysis turned Hilbert's remaining question, decidability, into a question about machines.
