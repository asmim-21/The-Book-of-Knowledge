---
title: Cantor's diagonal argument
summary: A short, devastating proof that the real numbers cannot be listed — and a technique that reappears in Gödel and Turing.
order: 1
---

The **diagonal argument** is **Georg Cantor**'s 1891 proof that the real numbers are **uncountable**: no list, however cleverly arranged, can include them all. His 1874 proof used nested intervals; the diagonal version is simpler and far more general.

## How it works

Suppose someone claims to have listed every real number between 0 and 1 as infinite decimals:

1. 0.**5**1049…
2. 0.4**1**327…
3. 0.88**8**00…
4. 0.141**5**9…

…and so on forever. Now build a new number by going down the **diagonal** — the first digit of the first number, the second digit of the second, and so on — and changing each one. A simple rule: write 4 wherever the diagonal digit is not 4, and 5 wherever it is. Here the diagonal reads 5, 1, 8, 5…, so the new number begins 0.4444…

This new number differs from the first number in the first decimal place, from the second in the second place, and from the *n*th in the *n*th place. So it is nowhere on the list. Since the list was arbitrary, *every* list misses some real number. (Using only the digits 4 and 5 avoids the snag that 0.0999… equals 0.1000….)

## The general form

The same trick proves **Cantor's theorem**: no set can be matched one-to-one with its own **power set**. Given any pairing of elements with subsets, form the set *D* of elements that are *not* in the subset they are paired with; *D* cannot be paired with anything. So every infinity is outdone by a larger one.

## Where it reappears

Diagonalisation became one of the most powerful tools in logic. **Russell's paradox** has the same shape (the set of sets not containing themselves). **Gödel** (1931) used a diagonal construction to build a sentence that says of itself that it is unprovable. **Alan Turing** (1936) used one to show that no program can decide, for every program, whether it halts. **Tarski** used it to show that truth in arithmetic cannot be defined in arithmetic.

**Ludwig Wittgenstein** and some constructivists doubted it shows that a completed larger infinity exists.

## Threads

- [[computability]] — Turing's proof that the halting problem is unsolvable is a diagonal argument applied to programs.
- [[entscheidungsproblem]] — Gödel's self-referential sentence and the halting problem both descend from Cantor's diagonal trick.
