---
title: The first incompleteness theorem
summary: How Gödel made arithmetic talk about itself and built a true sentence it cannot prove.
order: 1
---

The **first incompleteness theorem** (1931) states that any consistent, effectively axiomatised formal system capable of expressing elementary arithmetic contains a sentence that the system can neither prove nor refute. Kurt Gödel proved it in Vienna and published it in the *Monatshefte für Mathematik und Physik*.

## How it works

**Gödel numbering.** Gödel assigned each basic symbol a number. A formula, which is a string of symbols, is coded by multiplying successive primes raised to the symbols' codes: 2^(code of first symbol) × 3^(code of second) × 5^(code of third)… Because every whole number factorises into primes in exactly one way (the **fundamental theorem of arithmetic**), the number can always be decoded back into the formula. A proof, being a sequence of formulas, gets a number too.

**Arithmetising syntax.** Once formulas are numbers, claims such as "formula *y* follows from formula *x* by a rule" become claims about numerical relations. Gödel showed these relations are **primitive recursive** — computable by simple nested counting — and so expressible inside arithmetic. In particular there is a formula Prov(*y*) meaning "the formula with number *y* has a proof".

**Diagonalisation.** Using a substitution trick, Gödel produced a sentence G that is provably equivalent to "not Prov(⌜G⌝)", where ⌜G⌝ is G's own number. G says, in code: "I am not provable."

## The argument

If the system proved G, it would prove a sentence asserting its own unprovability — and a consistent system that proves G also, in effect, proves that G has a proof, giving a contradiction. So G is unprovable. Showing that the negation of G is also unprovable needed Gödel's assumption of **ω-consistency**; **J. Barkley Rosser** removed it in 1936 with a cleverer sentence saying "if I am provable, my negation has a shorter proof".

## Example and significance

G's truth is visible from outside the system but not demonstrable inside it. Crucially the system can be enlarged — take G as an axiom — but the new system has a new Gödel sentence. The same diagonal method later powered Turing's halting proof, Tarski's undefinability of truth, and **Löb's theorem** (1955) on self-referential provability.

## Threads

- [[rationalism-leibniz]] — Leibniz dreamed of a "universal characteristic" coding all thought in symbols; Gödel numbering realised the coding and found its limit.
- [[aristotle-syllogism]] — Aristotle first treated valid argument as a matter of form; Gödel showed formal proof can never exhaust truth.
- [[math-godel-second]] — The second theorem is obtained by formalising this very argument inside the system.
