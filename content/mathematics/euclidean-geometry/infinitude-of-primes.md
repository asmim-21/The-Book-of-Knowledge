---
title: The infinitude of primes
summary: Euclid's proof that there is no largest prime number — one of the oldest and most elegant arguments in mathematics.
order: 4
---

A **prime number** is a whole number greater than 1 whose only divisors are 1 and itself: 2, 3, 5, 7, 11, 13 and so on. Primes are the building blocks of arithmetic, because every whole number factorises into primes in exactly one way — the **fundamental theorem of arithmetic**, whose key step, **Euclid's lemma** (if a prime divides a product, it divides one of the factors), appears in *Elements* VII.30.

## The proof

*Elements* IX.20 states that the primes are more numerous than any assigned multitude — in modern terms, there are infinitely many. The argument runs:

1. Take any finite list of primes, say p₁, p₂, … pₙ.
2. Multiply them together and add 1, giving N = p₁ × p₂ × … × pₙ + 1.
3. N leaves remainder 1 when divided by any prime on the list, so none of them divides it.
4. But N is either prime itself or divisible by some prime. Either way, there is a prime not on the list.

So no finite list contains all the primes. Euclid phrases it with three primes and never speaks of a completed infinite collection — Greek mathematics, following **Aristotle**, preferred **potential infinity** (you can always go further) to **actual infinity**.

## Further results

In Book IX Euclid also shows that when 2ⁿ − 1 is prime, 2ⁿ⁻¹(2ⁿ − 1) is a **perfect number** (equal to the sum of its proper divisors, like 6 and 28); **Euler** proved in the 18th century that every even perfect number has this form. In 1896 **Jacques Hadamard** and **Charles-Jean de la Vallée Poussin** independently proved the **prime number theorem**, that the number of primes up to x is roughly x divided by its natural logarithm, as Gauss and Legendre had conjectured. **Bernhard Riemann**'s 1859 paper linked the primes to his zeta function; the **Riemann hypothesis** remains unproved.

## Where it shows up today

The **RSA** system (Rivest, Shamir and Adleman, 1977) secures online banking and messaging using the fact that multiplying two large primes is easy but factorising the product is extremely hard. The **Euclidean algorithm**, also from the *Elements*, is still used inside these systems.

## Threads

- [[algorithms]] — Euclid's algorithm for the greatest common divisor is often called the oldest algorithm still in use, and runs inside modern cryptography.
- [[set-theory]] — Euclid avoided completed infinities; Cantor later made the infinite set of primes an object to be measured.
- [[aristotle]] — Aristotle's distinction between potential and actual infinity shaped how Greek mathematicians like Euclid stated their results.
