---
title: Algorithms
summary: Step-by-step procedures for solving problems — the word itself honours al-Khwarizmi.
order: 1
---

An **algorithm** is a finite, unambiguous sequence of steps that turns an input into an output: a recipe precise enough that a machine, or a person with no understanding of the problem, could follow it and get the right answer. Long division is an algorithm; so is the procedure your phone uses to find the fastest route home, and the one a search engine uses to rank billions of pages. Algorithms are the intellectual heart of computing. Hardware changes every few years, but a good algorithm — Euclid's, for instance — can remain useful for two thousand years.

## Who and when

The idea is far older than computers. Old Babylonian clay tablets (c. 1800–1600 BCE) set out worked procedures for problems such as finding square roots and solving what we would now call quadratic equations, written as sequences of instructions applied to example numbers. **Euclid**'s *Elements* (c. 300 BCE) gives the **Euclidean algorithm** for the greatest common divisor of two numbers: repeatedly replace the larger number by the remainder when it is divided by the smaller, until the remainder is zero. The Greek **sieve of Eratosthenes** (3rd century BCE) finds prime numbers by crossing out multiples. Chinese mathematicians in *The Nine Chapters on the Mathematical Art* (compiled by around the 1st century CE) described a method equivalent to **Gaussian elimination** for solving systems of linear equations, and Indian mathematicians such as **Aryabhata** (5th–6th century CE) gave the *kuṭṭaka* ("pulveriser") method for solving linear equations in whole numbers.

The word comes from **Muhammad ibn Musa al-Khwarizmi** (c. 780–c. 850), a scholar at the **House of Wisdom** in Baghdad. His treatise on calculating with Hindu–Arabic numerals survives in Latin translations that begin *Dixit Algorizmi* ("Thus spoke al-Khwarizmi"), and medieval Europeans came to call the new decimal methods *algorism*. His other great book, on *al-jabr* (restoring) and *al-muqābala* (balancing), gave us "algebra".

The modern, rigorous notion arrived in the 1930s, when **Alan Turing**, **Alonzo Church**, **Kurt Gödel** and **Emil Post** gave precise mathematical definitions of an "effective procedure" (see [[computability]]). The field of **algorithm design and analysis** as we know it took shape from the 1950s and 60s, with figures such as **Edsger Dijkstra** in the Netherlands, **Tony Hoare** in Britain, and **Donald Knuth** in the United States, whose multi-volume *The Art of Computer Programming* (from 1968) became the field's encyclopedia and who popularised the mathematical analysis of running times.

## The core idea

What makes something an algorithm? Knuth listed five properties:

- **Finiteness** — it must stop after a finite number of steps.
- **Definiteness** — each step must be precisely defined, leaving nothing to interpretation.
- **Input** — zero or more quantities given at the start.
- **Output** — one or more results related to the inputs.
- **Effectiveness** — every operation must be basic enough to be carried out exactly, in principle by a person with pencil and paper.

The distinction between a **problem** and an **algorithm** is crucial. "Sort this list" is a problem; **bubble sort**, **merge sort** and **quicksort** are different algorithms that solve it, with very different costs. And an algorithm is different again from a **program**, which is one particular implementation of an algorithm in a particular programming language.

## How it works: design techniques

Computer scientists have catalogued a handful of powerful strategies that recur across thousands of algorithms:

- **Brute force** — try every possibility. Simple and always correct, but often hopelessly slow.
- **Divide and conquer** — split a problem into smaller copies of itself, solve those (often recursively), and combine the results. Merge sort, quicksort and the **fast Fourier transform** (Cooley and Tukey, 1965, though Gauss had anticipated it around 1805) work this way.
- **Greedy algorithms** — make the locally best choice at each step and never look back. Dijkstra's shortest-path algorithm and **Huffman coding** are greedy and provably optimal; for many other problems greed gives only an approximation.
- **Dynamic programming** — a term coined by **Richard Bellman** in the 1950s — solves overlapping subproblems once and stores their answers in a table. It underlies DNA sequence alignment, spell-checkers' edit distances and route planning.
- **Backtracking and search** — explore a tree of choices, abandoning branches that cannot succeed, as in solving Sudoku or the eight-queens puzzle.
- **Randomised algorithms** — use coin flips to gain speed or simplicity, such as randomised quicksort or the **Miller–Rabin** primality test.
- **Approximation and heuristics** — when the exact answer is too expensive, settle for a provably good or merely practical one.

Algorithms work on **data structures** — ways of organising information so that the operations you need are fast. **Arrays**, **linked lists**, **hash tables**, **trees** (such as binary search trees and B-trees in databases), **heaps** and **graphs** each trade speed of one operation against another. Knuth's maxim that algorithms and data structures are two sides of one coin was echoed by **Niklaus Wirth**'s 1976 book title *Algorithms + Data Structures = Programs*.

## Measuring efficiency

The central tool of the field is **asymptotic analysis**: instead of timing a program on one computer, we ask how the number of steps grows as the input size *n* grows, and express it in **Big O notation** (see [[big-o]]). Searching an unsorted list takes O(*n*) steps; **binary search** on a sorted list takes only O(log *n*), so a million items need about twenty comparisons. Good comparison-based sorting takes O(*n* log *n*), and it has been proved that no comparison sort can do better in the worst case. Some problems appear to need **exponential** time, and whether they truly do is the great **P versus NP** question (see [[p-vs-np]]).

## Key examples

- **Euclid's algorithm** — still used inside modern cryptography to compute modular inverses.
- **Binary search** — the "guess the number, higher or lower" strategy.
- **Sorting** — merge sort (described by John von Neumann in 1945), quicksort (Hoare, 1959–61) and the hybrid **Timsort** used in Python and Java (see [[sorting]]).
- **Shortest paths** — Dijkstra's algorithm (conceived in 1956, published 1959), the basis of route-finding (see [[graphs]]).
- **PageRank** — Larry Page and Sergey Brin's 1998 method of ranking web pages by the links pointing to them.
- **The simplex method** — George Dantzig's 1947 algorithm for linear programming, which schedules airlines and refineries.
- **Public-key cryptography** — RSA (1977) relies on the gulf between the easy algorithm for multiplying primes and the apparently hard problem of factoring their product.

## Key terms

- **Algorithm** — a finite, precise procedure for solving a problem.
- **Data structure** — a way of organising data for efficient access and modification.
- **Recursion** — a procedure that calls itself on smaller instances of the problem.
- **Big O** — notation describing an upper bound on how cost grows with input size.
- **Worst case / average case** — the cost on the hardest input versus the typical one.
- **Heuristic** — a rule of thumb that usually works but carries no guarantee.
- **Correctness proof** — a mathematical demonstration that an algorithm always produces the right output, often using a **loop invariant**.
- **Tractable / intractable** — solvable in polynomial time versus apparently requiring exponential time.

## Criticisms and debates

Within computer science, a long-running debate concerns whether worst-case analysis is the right yardstick. The simplex method is exponential in the worst case yet fast in practice, a puzzle partly resolved by **smoothed analysis** (Spielman and Teng, 2001). Others argue that theory has drifted from engineering, where constant factors, memory caches and parallel hardware often matter more than asymptotic class.

Outside the field, "the algorithm" has become shorthand for opaque automated decision-making: the feed that shapes what we see, the score that decides bail or credit. Scholars such as **Cathy O'Neil** (*Weapons of Math Destruction*, 2016) and **Safiya Umoja Noble** (*Algorithms of Oppression*, 2018) argue that algorithms encode the values and blind spots of their designers and data, while appearing neutral (see [[ai-ethics]]). The mathematician's clean procedure and the social scientist's "algorithmic power" are related but not identical ideas, and it helps to keep them distinct.

## Legacy and why it matters now

Algorithms are the reason computers became useful faster than hardware alone would allow: improvements in algorithms for tasks such as solving linear systems or factoring have at times outpaced improvements in chips. Algorithmic thinking — breaking a problem into precise steps, considering edge cases, weighing time against space — is now taught in schools worldwide as **computational thinking**, a term popularised by Jeannette Wing in 2006. And the oldest questions remain alive: what can be done by rule, and what cannot?

## Threads

- [[islamic-golden-age]] — 'Algorithm' comes from al-Khwarizmi's name; 'algebra' from his book al-jabr.
- [[euclidean-geometry]] — Euclid's Elements contains the Euclidean algorithm, still used inside modern cryptography.
- [[zero]] — Efficient arithmetic algorithms depended on the Indian place-value system with zero, carried west through al-Khwarizmi.
- [[programming]] — A program is one concrete implementation of an algorithm in a particular language.
- [[economics]] — Linear programming and optimisation algorithms grew up alongside operations research and economic planning.
- [[symbolic-ai]] — Early AI treated intelligence as heuristic search through a tree of possibilities, an algorithmic idea.
- [[gastronomy]] — A recipe is the classic example of an algorithm: a finite, ordered set of steps that turns inputs into an output.
