---
title: ZFC and the axiom of choice
summary: The axioms of Zermelo–Fraenkel set theory, the standard foundation of mathematics, and the controversial axiom of choice that yields the Banach–Tarski paradox.
order: 4
---

**ZFC** — **Zermelo–Fraenkel set theory with the Axiom of Choice** — is the standard foundation of modern mathematics, keeping Cantor's set theory while avoiding the paradoxes.

## Origins

**Ernst Zermelo** published the first axioms for sets in 1908, partly to defend his 1904 **well-ordering theorem**. **Abraham Fraenkel** and **Thoralf Skolem** added **replacement** in 1922, and **John von Neumann** **foundation** in the mid-1920s. Crucially, you may only **separate** members out of an existing set, not form a set from any property — which blocks Russell's paradox.

## The axioms in plain words

- **Extensionality** — sets with the same members are the same set.
- **Empty set** — there is a set with no members.
- **Pairing** — for any two things there is a set containing just them.
- **Union** — you can pool the members of the members of a set.
- **Power set** — every set has a set of all its subsets.
- **Infinity** — there is an infinite set (one containing 0, 1, 2… built as sets).
- **Separation** — from any set you can pick out the members with a given property.
- **Replacement** — the image of a set under a definable function is a set.
- **Foundation** — no set is a member of itself, and there are no infinite descending membership chains.
- **Choice** — from any collection of non-empty sets you can choose one member of each.

## The trouble with choice

The **axiom of choice** (AC) asserts that a choice exists even when no rule can specify it. **Giuseppe Vitali** (1905) used it to build a set of real numbers with no sensible length. **Stefan Banach** and **Alfred Tarski** (1924) proved the **Banach–Tarski paradox**: a solid ball can be cut into finitely many pieces (five suffice) and reassembled, by rotations and shifts, into two balls each the same size as the original. The pieces have no definable volume.

Gödel (1938) and Cohen (1963) showed AC is independent of the other axioms; most mathematicians accept it because so much, such as every vector space having a basis, depends on it.

## Threads

- [[second-incompleteness-theorem]] — By Gödel's second theorem, ZFC cannot prove its own consistency, if it is consistent.
- [[atomic-theory]] — Banach–Tarski is impossible with real objects partly because matter is made of finitely many atoms, not infinitely divisible points.
- [[computing]] — Computer proof assistants now check mathematics against foundations like ZFC and type theory.
