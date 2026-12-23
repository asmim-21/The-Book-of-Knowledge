---
title: Programming paradigms
summary: Imperative, object-oriented, functional and logic programming — different philosophies of what a program is.
order: 1
---

A **programming paradigm** is a fundamental style of programming: a way of thinking about what a program is and how it should be structured. Most modern languages mix several paradigms, but each embodies a distinct philosophy.

## The main paradigms

- **Imperative programming** — a program is a sequence of **commands** that change the computer's **state**: FORTRAN, C and early BASIC are imperative. **Structured programming**, championed by Edsger Dijkstra in the late 1960s, disciplined this style by replacing tangled "go to" jumps with nested blocks, loops and procedures.
- **Object-oriented programming (OOP)** — a program is a collection of **objects**, each bundling data with the **methods** that operate on it, and objects communicate by sending messages. Key ideas are **encapsulation** (hiding internal details), **inheritance** (defining new kinds of objects as variations of existing ones) and **polymorphism** (different objects responding to the same message in their own way). It began with **Simula** (Dahl and Nygaard, Oslo, 1967) and was developed into a full philosophy by **Alan Kay**, who coined the term, in **Smalltalk**. C++ and Java made it dominant from the 1990s.
- **Functional programming** — a program is a composition of **mathematical functions** that return values without changing state. Data is **immutable**; functions can take and return other functions (**higher-order functions**). Descended from Church's lambda calculus via **Lisp** (1958), it was refined in **ML** (Robin Milner, Edinburgh, 1970s) and **Haskell** (1990), a "pure" functional language.
- **Logic programming** — a program is a set of **facts and rules** in formal logic, and running it means asking a question that the system answers by logical deduction. **Prolog** (Colmerauer and Roussel, Marseille, 1972) was adopted by Japan's Fifth Generation project.

## A concrete example

To add up the numbers in a list, an imperative program creates a running total and loops through the list adding each item. A functional program defines the sum of an empty list as zero and the sum of any other list as its first item plus the sum of the rest — a **recursive** definition with no changing variables.

## Debates

Critics of OOP argue that deep inheritance hierarchies create fragile, tangled code; advocates of functional programming argue that avoiding mutable state makes programs easier to reason about and to run in parallel on multicore chips, which is why functional features have spread into Java, JavaScript and C#. The idea that a language shapes how its programmers think is sometimes called the programming version of the Sapir–Whorf hypothesis.

## Threads

- [[linguistic-relativity]] — Programmers often claim that the paradigm a language embodies shapes how they think about problems.
- [[plato]] — Object-oriented classes, of which individual objects are instances, are often compared to Plato's Forms.
