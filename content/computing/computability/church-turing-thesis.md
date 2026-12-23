---
title: The Church–Turing thesis and lambda calculus
summary: The claim that every effectively calculable function can be computed by a Turing machine — and Church's elegant language of functions.
order: 3
---

The **Church–Turing thesis** states that any function that can be computed by an **effective procedure** — a mechanical method a human could follow without insight or ingenuity, given unlimited time and paper — can be computed by a **Turing machine** (equivalently, expressed in Church's **lambda calculus**). It is called a *thesis* rather than a theorem because "effective procedure" is an informal, intuitive notion; the thesis proposes that the formal definitions capture it exactly.

## Lambda calculus

**Alonzo Church** (1903–1995) developed the **lambda calculus** at Princeton in the early 1930s. It has only three ingredients: variables, **function abstraction** (λx. *body*, meaning "the function that takes x and returns the body") and **application** (applying a function to an argument). Computation is simply substitution. Remarkably, numbers, true and false, pairs and recursion can all be encoded as functions; the number two, for instance, can be represented as "apply a function twice". Church used this system to show in 1936 that the *Entscheidungsproblem* is unsolvable, a few months before Turing.

## Why people believe the thesis

The evidence is a striking **convergence**. Church's lambda calculus, Turing's machines, Gödel and Herbrand's general recursive functions, Post's production systems and later models — register machines, cellular automata, modern programming languages — were all proved to compute exactly the same class of functions. Turing showed in 1937 that his machines and Church's lambda calculus were equivalent. Gödel, who had doubted Church's proposal, was persuaded by Turing's analysis of what a human computer does.

## Variants and debates

- The **physical Church–Turing thesis** makes a stronger, empirical claim: any function computable by a physical system is Turing-computable. Philosophers including Jack Copeland have stressed that this is a different claim from Turing's original one.
- The **extended (complexity-theoretic) thesis** says any reasonable model can be simulated by a Turing machine with at most polynomial slowdown. **Quantum computers** are the main challenge: Shor's factoring algorithm suggests they may be exponentially faster for some problems, though they compute nothing uncomputable.

## Where it shows up today

Lambda calculus is the ancestor of **functional programming**: John McCarthy's **Lisp** (1958), **ML**, **Haskell** and the "lambda" functions found in Python, JavaScript and Java. Its typed versions connect to logic through the **Curry–Howard correspondence**, which treats programs as proofs and underlies proof assistants such as Coq (now Rocq) and Lean.

## Threads

- [[programming-paradigms]] — Functional programming languages descend directly from Church's lambda calculus.
- [[quantum-mechanics]] — Quantum computing challenges the extended Church–Turing thesis about efficient computation.
- [[symbolic-logic]] — The Curry–Howard correspondence shows that typed lambda terms and logical proofs are the same structures.
