---
title: The syllogism & term logic
summary: Aristotle's system of valid deductions — the first formal logic.
order: 1
---

A **categorical syllogism** has two premises and a conclusion, built from three **terms**: the **major term** (the predicate of the conclusion), the **minor term** (its subject) and the **middle term**, which appears in both premises but not the conclusion and links them. In "All mammals are animals; all dogs are mammals; so all dogs are animals", "mammals" is the middle term.

Every proposition takes one of four forms, later given vowel labels by medieval logicians:

- **A** — universal affirmative: All S are P.
- **E** — universal negative: No S are P.
- **I** — particular affirmative: Some S are P.
- **O** — particular negative: Some S are not P.

The **square of opposition** shows how these relate: A and O are *contradictories* (exactly one is true), A and E are *contraries* (can't both be true), and so on. Arranging the middle term in different positions gives four **figures**, and combining figures with proposition types gives 256 possible **moods**, of which 24 are traditionally valid. Medieval students memorised them with names like **Barbara** (AAA: all, all, all), **Celarent** (EAE) and **Darii** (AII).

Aristotle's insight was that validity depends only on **form**: replace the terms with letters and the argument is still valid. That idea is the seed of all formal logic. Its limits — it can't handle relations like "every person loves someone" or multiple generality — were overcome by **Frege's predicate logic** (1879), which uses quantifiers (∀, ∃) and variables. Term logic survives in the Venn diagrams taught at school and in database query logic.

## Threads

- [[symbolic-logic]] — Boole and Frege replaced Aristotle's term logic with symbolic and predicate logic, but kept his insight that validity depends on form.
- [[algorithms]] — Formal rules that work regardless of content are the first step toward mechanical computation.
