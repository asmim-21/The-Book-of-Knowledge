---
title: P versus NP
summary: The million-dollar question of whether every problem whose answer is easy to check is also easy to solve.
order: 2
---

**P versus NP** is the most famous unsolved problem in computer science and one of the seven **Millennium Prize Problems** announced by the Clay Mathematics Institute in 2000, each carrying a US$1 million prize. It asks whether every problem whose solution can be **checked** quickly can also be **solved** quickly.

## What it is

- **P** (polynomial time) is the class of decision problems that can be solved by an algorithm whose running time grows as a polynomial in the input size — "efficiently solvable" problems, such as sorting or finding shortest paths.
- **NP** (nondeterministic polynomial time) is the class of problems where a proposed solution, once given, can be **verified** in polynomial time. A completed Sudoku grid is easy to check; finding one from a sparse starting grid on a large board seems much harder.

Every problem in P is also in NP. The question is whether NP contains problems that are genuinely harder — whether **P ≠ NP**. Most researchers believe so, but no one has proved it.

## NP-completeness

In 1971 **Stephen Cook** (working in Toronto) proved that the **Boolean satisfiability problem (SAT)** — can the variables of a logical formula be set to make it true? — is **NP-complete**: every problem in NP can be translated into it efficiently. **Leonid Levin** proved an equivalent result independently in the Soviet Union, so it is called the **Cook–Levin theorem**. In 1972 **Richard Karp** showed that 21 classic problems, including the **travelling salesman** problem, **graph colouring** and **knapsack**, are also NP-complete. Thousands more have since been added, from protein folding models to scheduling and even generalised versions of games such as Tetris and Minesweeper. If any one NP-complete problem had a polynomial algorithm, all of them would.

## Why it matters

If P = NP with a practical algorithm, much of modern **cryptography** would collapse, but so would the hardness of countless optimisation problems in logistics, biology and mathematics; even finding proofs of theorems could become routine. If P ≠ NP, as expected, then some problems are inherently hard, and we must rely on **approximation algorithms**, **heuristics** and clever solvers. In practice, modern **SAT solvers** routinely handle industrial instances with millions of variables, showing that worst-case hardness does not always bite.

## Debates

Proofs of both P = NP and P ≠ NP are regularly announced and regularly found flawed. Known **barrier results** — relativisation (Baker, Gill and Solovay, 1975), natural proofs (Razborov and Rudich, 1994) and algebrisation (Aaronson and Wigderson, 2008) — show that whole families of proof techniques cannot settle the question.

## Threads

- [[godel-incompleteness]] — Like Gödel's incompleteness, P versus NP is a question about the limits of what mechanical reasoning can achieve.
- [[cryptography]] — Public-key cryptography depends on problems believed to be hard, which only makes sense if P ≠ NP.
- [[game-theory]] — Computing equilibria in games is a major topic in complexity theory, and finding Nash equilibria is believed to be intractable in general.
