---
title: Boolean algebra
summary: Boole's algebra of 1 and 0, which reduced logic to calculation and later became the wiring plan of every computer.
order: 1
---

**Boolean algebra** is the algebra of two values: true (1) and false (0), with operations for "and", "or" and "not".

## Boole's idea

**George Boole** (1815–1864), son of a Lincoln shoemaker, taught himself mathematics and became the first professor of mathematics at Queen's College Cork in 1849. In *The Mathematical Analysis of Logic* (1847) and *An Investigation of the Laws of Thought* (1854) he proposed that the laws of reasoning could be written as equations. If *x* stands for "white things" and *y* for "sheep", then *xy* stands for "white sheep". The universe of discourse is 1 and the empty class is 0, so 1 − *x* means "not *x*".

The striking law is **x² = x** (in modern terms, *x* AND *x* = *x*): selecting white things from white things leaves white things. Ordinary numbers obey this only for 0 and 1, which is why Boole's algebra is an algebra of 0 and 1. From it he derived the **law of non-contradiction**, *x*(1 − *x*) = 0: nothing is both *x* and not-*x*.

## How it works

In modern notation the operations are AND (∧, conjunction), OR (∨, disjunction) and NOT (¬, negation). They obey laws such as:

- **Commutativity**: *x* ∧ *y* = *y* ∧ *x*.
- **Distributivity**: *x* ∧ (*y* ∨ *z*) = (*x* ∧ *y*) ∨ (*x* ∧ *z*).
- **De Morgan's laws**: ¬(*x* ∧ *y*) = ¬*x* ∨ ¬*y*, named after Boole's contemporary **Augustus De Morgan**.

Boole's own "or" was exclusive and his notation clumsy; Jevons, Venn and Peirce reshaped it into the inclusive version used today, and Edward Huntington gave it clean axioms in 1904.

## From logic to circuits

In his 1937 MIT master's thesis, **Claude Shannon** showed that relay and switching circuits obey Boolean algebra: two switches in series behave like AND, two in parallel like OR. Any logical function could therefore be built from switches, and any circuit simplified by algebra. Transistors replaced relays, but the principle is unchanged: a processor is a vast network of **logic gates**.

Boolean logic now runs through programming languages, search operators (cats AND NOT dogs) and database queries.

## Threads

- [[information-theory]] — Shannon, who mechanised Boole's algebra in 1937, went on to found information theory in 1948.
- [[algorithms]] — Boolean operations are the elementary steps from which every algorithm running on a chip is ultimately built.
- [[frege-concept-script]] — Boole's algebra could handle classes but not quantifiers like "every" and "some"; Frege supplied them.
