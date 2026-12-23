---
title: The halting problem
summary: Turing's proof that no program can ever decide, for every program, whether it will finish or run forever.
order: 2
---

The **halting problem** asks: given the code of a program and an input, will the program eventually stop, or will it run forever? Alan Turing proved in 1936 that **no algorithm can answer this correctly for all programs and inputs**. It was the first natural problem shown to be **undecidable**, and it remains the template for proving that other problems are impossible to solve by computer.

## How the proof works

The proof is a **proof by contradiction** using a self-referential trick, a **diagonal argument** descended from Georg Cantor's proof that the real numbers cannot be listed.

1. Suppose there were a program `HALTS(P, x)` that always correctly answers "yes" if program P halts on input x, and "no" otherwise.
2. Build a new program `TROUBLE(P)`: it runs `HALTS(P, P)`, asking whether P halts when fed its own code. If the answer is "yes", TROUBLE deliberately loops forever; if "no", it halts.
3. Now ask what happens when TROUBLE is run on itself. If it halts, then `HALTS` said it would not halt — contradiction. If it does not halt, then `HALTS` said it would halt — contradiction again.

So `HALTS` cannot exist. The argument is close kin to the **liar paradox** ("this sentence is false") and to Gödel's self-referential sentence that asserts its own unprovability. Turing's original paper framed it slightly differently, in terms of machines that print digits forever; the modern "halting" formulation was popularised by **Martin Davis** in the 1950s.

## A concrete example

The **Collatz conjecture** asks whether the rule "if *n* is even, halve it; if odd, take 3*n* + 1" always eventually reaches 1. A three-line program that searches for a counterexample would halt if and only if the conjecture is false. Knowing whether such programs halt would settle famous open problems — including, in the same way, **Goldbach's conjecture** — which hints at why a general halting-checker is too good to be true.

## Consequences

- **Rice's theorem** (1953): any non-trivial property of a program's behaviour is undecidable.
- No perfect **antivirus** or **bug finder** can exist; real tools either miss some problems or raise false alarms.
- Compilers cannot always detect infinite loops or dead code.

Engineers work around the limit with **approximations**: static analysers, type systems and timeouts. Some languages deliberately restrict themselves so that all programs terminate, trading universality for certainty.

## Threads

- [[symbolic-logic]] — The halting proof is a self-referential argument in the family of the liar paradox and Russell's paradox.
- [[software-reliability]] — The halting problem is why no tool can ever guarantee to find every bug in software.
