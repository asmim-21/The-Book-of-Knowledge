---
title: Big O and complexity
summary: How computer scientists measure the cost of an algorithm by how fast it grows as problems get bigger.
order: 1
---

**Computational complexity** measures how much of a resource — usually **time** (the number of basic steps) or **space** (memory) — an algorithm needs as a function of the size of its input, *n*. Rather than timing a program on one machine, which depends on the hardware, computer scientists ask how the cost **grows**. This is written in **Big O notation**, borrowed from the number theorists Paul Bachmann (1894) and Edmund Landau, and popularised in computing by Donald Knuth in the 1970s.

## How it works

Saying an algorithm runs in O(*f*(*n*)) means that, for large enough inputs, its cost is at most a constant multiple of *f*(*n*). Constants and smaller terms are dropped: 3*n*² + 5*n* + 100 is simply O(*n*²), because for big *n* the squared term dominates.

The common classes, from fast to slow:

- **O(1)** — constant: looking up an item in an array by its position.
- **O(log *n*)** — logarithmic: binary search; doubling the data adds just one step.
- **O(*n*)** — linear: reading every item once.
- **O(*n* log *n*)** — the cost of efficient sorting.
- **O(*n*²)** — quadratic: comparing every pair, as in bubble sort.
- **O(2ⁿ)** — exponential: trying every subset.
- **O(*n*!)** — factorial: trying every ordering, as in brute-force solutions to the travelling salesman problem.

## A concrete example

Suppose a computer performs a billion simple steps per second. With *n* = 100, an O(*n*²) algorithm needs ten thousand steps — instant. An O(2ⁿ) algorithm needs about 10³⁰ steps, which would take vastly longer than the age of the universe. This is why the shape of growth matters far more than the speed of the chip: no hardware improvement rescues an exponential algorithm.

## Who argued about it

The formal theory of complexity classes was founded by **Juris Hartmanis** and **Richard Stearns** in their 1965 paper "On the Computational Complexity of Algorithms", which earned them the 1993 Turing Award. **Alan Cobham** and **Jack Edmonds** (both 1965) independently proposed that "efficient" should mean **polynomial time** — a definition now called the **Cobham–Edmonds thesis**. Critics point out that an O(*n*¹⁰⁰) algorithm is polynomial but useless, while some exponential algorithms are fine on real inputs; the thesis is a convenient idealisation rather than a law.

## Where it shows up today

Big O is the lingua franca of software engineering job interviews, database design and machine learning, where the **quadratic** cost of attention in transformers (each word compared with every other) drives research into more efficient architectures. Complexity also underpins security: cryptography deliberately relies on problems believed to require exponential time to crack.

## Threads

- [[calculus]] — Big O notation came from analysis and number theory, where it describes how functions behave in the limit.
- [[comp-llm-transformer]] — The quadratic cost of attention in transformers is a central complexity problem in modern AI.
- [[infinity]] — Asymptotic analysis studies behaviour as inputs grow without bound, a tamed version of the infinite.
