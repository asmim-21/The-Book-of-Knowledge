---
title: The Entscheidungsproblem and the halting problem
summary: Church and Turing showed in 1936 that no mechanical procedure can decide every mathematical question.
order: 3
---

The **Entscheidungsproblem** ("decision problem"), posed by David Hilbert and Wilhelm Ackermann in their 1928 textbook on logic, asked for an algorithm that, given any statement of first-order logic, would decide whether it is universally valid. Gödel's theorems left it open. In 1936 two people answered it independently, and negatively.

## Church and Turing

**Alonzo Church**, at Princeton, defined effective computability using his **lambda calculus** and showed that no lambda-definable procedure solves the decision problem. A few months later **Alan Turing**, a young fellow at King's College, Cambridge, published *On Computable Numbers, with an Application to the Entscheidungsproblem* (1936). Turing modelled a human computing by hand as an abstract machine: an infinite tape of squares, a read–write head, and a finite table of instructions. He then described a **universal machine** able to simulate any other given its description — the theoretical blueprint of the programmable computer. The claim that these definitions capture everything "mechanically calculable" is the **Church–Turing thesis**.

## The halting problem

Turing's argument is now usually told through the **halting problem**: is there a program H that, given any program P and input, correctly says whether P eventually stops? Suppose there were. Build a contrary program D that asks H about itself run on its own code, and does the opposite — loops forever if H says "halts", stops if H says "loops". Asking whether D halts on itself yields a contradiction either way. So H cannot exist. This is the same **diagonal** self-reference Gödel used, recast for machines.

## Consequences

Because valid logical statements can encode questions about machines halting, an algorithm for the Entscheidungsproblem would solve the halting problem; so none exists. **Rice's theorem** (1953) generalises the result: no algorithm can decide any non-trivial property of what programs do. Practical consequences are everywhere. Antivirus software, compilers and code checkers work by approximation and can never be perfect; questions about whether code is free of a certain bug are, in general, undecidable. Turing went on to break Enigma codes at Bletchley Park and to ask, in 1950, whether machines can think.

## Threads

- [[computability]] — The universal machine introduced in this paper is the conceptual origin of the stored-program computer.
- [[algorithms]] — The halting problem marks the outer boundary of what any algorithm can do.
- [[lucas-penrose-argument]] — Penrose's argument against machine minds relies on these results about what computation cannot do.
