---
title: Russell's paradox and Principia Mathematica
summary: The set of all sets that are not members of themselves broke naive set theory, and Russell and Whitehead's Principia tried to rebuild it.
order: 3
---

**Russell's paradox** is the discovery that the innocent-sounding idea "any property defines a set" leads to contradiction. **Bertrand Russell** found it in 1901 while studying Cantor's work; **Ernst Zermelo** had noticed the same problem independently around 1900 but did not publish it.

## The paradox

Some sets are members of themselves (the set of all abstract ideas is itself an abstract idea); most are not (the set of teaspoons is not a teaspoon). Let *R* be the set of all sets that are **not** members of themselves. Is *R* a member of *R*?

- If yes, then by definition it must not be a member of itself.
- If no, then it meets the condition and so must be a member.

Either way we contradict ourselves. The popular barber version (who shaves the barber who shaves all who do not shave themselves?) is easily answered — no such barber exists — but naive set theory said such a set *must* exist.

On 16 June 1902 Russell wrote to **Gottlob Frege**, whose *Grundgesetze* allowed exactly this construction. Frege conceded his foundations were shaken.

## The theory of types and Principia

Russell's answer was the **theory of types** (1908): individuals, sets of individuals, sets of sets, and so on, where a set may only contain things of lower type, so "a set containing itself" cannot be written. Russell's ramified version added further levels to block other paradoxes, which then needed the controversial **axiom of reducibility**.

With **Alfred North Whitehead** he built mathematics on this basis in *Principia Mathematica* (three volumes, 1910, 1912 and 1913). It is famously laborious — 1 + 1 = 2 arrives hundreds of pages in — and needed an **axiom of infinity** that looked less like logic than a claim about the world.

## Legacy

Mathematicians largely preferred Zermelo's axiomatic set theory, but type theory had a second life: Church's typed lambda calculus (1940), Martin-Löf's type theory and proof assistants such as Lean and Coq descend from it.

## Threads

- [[zfc]] — Zermelo's axioms of 1908, later ZFC, were the rival response to the paradox and became the standard one.
- [[first-incompleteness-theorem]] — Gödel's 1931 paper took *Principia Mathematica* and related systems as its target.
- [[computing]] — Type systems in programming languages descend from Russell's theory of types.
- [[computability]] — Church's lambda calculus, a close relative of type theory, proved equivalent in power to Turing's machines.
