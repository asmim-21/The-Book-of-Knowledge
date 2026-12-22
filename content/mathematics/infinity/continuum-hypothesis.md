---
title: The continuum hypothesis
summary: Is there an infinity between the whole numbers and the real line? Gödel and Cohen showed the standard axioms cannot decide.
order: 3
---

The **continuum hypothesis** (CH) asks whether there is any infinite size strictly between the size of the natural numbers (**ℵ₀**) and the size of the real numbers (the **continuum**, 2^ℵ₀). Cantor conjectured in 1878 that there is not: every infinite set of real numbers is either countable or as large as the whole line. In aleph notation, CH says **2^ℵ₀ = ℵ₁**.

## A century-long problem

Cantor never proved it, and in **David Hilbert**'s famous 1900 list of 23 problems it was **problem number one**.

## Gödel: it cannot be disproved

In 1938 **Kurt Gödel** announced, and in 1940 published in full, a proof that CH is **consistent** with the standard axioms of set theory, ZFC (assuming ZFC itself is consistent). He built a slimmed-down model of set theory, the **constructible universe** *L*, in which every set is built in stages from simpler ones using only definable operations. In *L*, both the axiom of choice and the continuum hypothesis are true. So ZFC cannot disprove CH.

## Cohen: it cannot be proved

In 1963 **Paul Cohen** of Stanford proved the other half: the *negation* of CH is also consistent with ZFC. He invented **forcing**, a technique for extending a model of set theory by adding new "generic" sets — in this case, enough new real numbers to make the continuum larger than ℵ₁. Cohen received the Fields Medal in 1966, and forcing became the main tool for proving **independence results**.

## Is it true or false?

So CH is **independent** of ZFC: the axioms leave it open. What follows is debated.

- **Platonists**, Gödel among them, think the universe of sets is real and CH has a definite truth value; we just need better axioms. Gödel himself suspected CH was false. **W. Hugh Woodin** has pursued new axioms that would settle it, at different times arguing for different answers.
- **Pluralists**, such as **Joel David Hamkins** with his "set-theoretic multiverse", argue there are many equally legitimate universes of sets, in some of which CH holds and in others not.
- **Formalists** say the question has no answer beyond what axioms we choose.

## Threads

- [[plato]] — Whether the continuum hypothesis has a definite truth value is a modern test case for mathematical Platonism.
- [[second-incompleteness-theorem]] — Independence results, like the unprovability of consistency, show how much formal axioms leave undecided.
