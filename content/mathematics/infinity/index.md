---
title: Set theory & infinity
summary: Cantor showed some infinities are bigger than others.
order: 6
---

**Set theory** is the mathematics of collections, and it became the language in which almost all of modern mathematics is written. Its most astonishing discovery, made by **Georg Cantor** in the 1870s, is that infinity comes in different sizes: there are exactly as many even numbers as whole numbers, but there are *more* points on a line than there are whole numbers — and beyond that lies an endless ladder of ever-larger infinities. What philosophers had treated for two thousand years as a single, forbidding idea became something mathematicians could count, compare and calculate with.

## Before Cantor: a dangerous idea

The Greeks were wary of the infinite. **Zeno of Elea** (5th century BCE) used it to argue that motion is impossible: to cross a room you must first cross half of it, then half the remainder, and so on without end (see [[atomism-parmenides]]). **Aristotle**, in *Physics* Book III, defused such puzzles by distinguishing the **potential infinite** — a process that can always continue, like counting — from the **actual infinite**, a completed infinite totality, which he held does not exist. That verdict dominated European and Islamic thought for centuries; **al-Kindī** used it to argue that the world must have a beginning. A few dissented: the ninth-century Baghdad mathematician **Thābit ibn Qurra** is often credited with suggesting that one infinity could be larger than another.

India took a bolder line. Jain cosmological texts such as the *Anuyogadvāra Sūtra* (its date is uncertain, perhaps the early centuries CE) classify numbers as **saṃkhyāta** (countable), **asaṃkhyāta** (innumerable) and **ananta** (infinite), and subdivide the infinite into several kinds — a remarkable anticipation of the idea that infinities differ, though not in Cantor's precise sense. A famous Upaniṣadic invocation says that when fullness is taken from fullness, fullness remains, an image often compared with the arithmetic of infinity.

In early modern Europe, **Galileo** noticed in *Two New Sciences* (1638) that the square numbers (1, 4, 9, 16…) can be paired one-to-one with all the whole numbers, even though most numbers are not squares. He concluded that "equal", "greater" and "less" simply do not apply to infinite quantities. **Bernard Bolzano**'s *Paradoxes of the Infinite* (published posthumously in 1851) took the infinite more seriously, and **Richard Dedekind** turned Galileo's paradox into a definition: a set is infinite if it can be matched one-to-one with a part of itself (*Was sind und was sollen die Zahlen?*, 1888).

## Who and when: Cantor

**Georg Cantor** (1845–1918), born in St Petersburg and working for his whole career at the University of Halle, came to set theory through a technical problem about trigonometric series. In 1874 he published a short paper proving that the **algebraic numbers** (solutions of polynomial equations with whole-number coefficients) can be listed, but the **real numbers** cannot. As a by-product this showed that **transcendental numbers**, such as π, must exist in overwhelming abundance. In 1878 he proved that a line and a square contain the same number of points, a result that so surprised him that he wrote to Dedekind that he saw it but did not believe it. In 1891 he gave the elegant **diagonal argument** (see [[math-infinity-diagonal]]), and in his *Beiträge* (1895–1897) he set out his theory of transfinite numbers.

## The core idea

Cantor's key move was to define size by **one-to-one correspondence** (a **bijection**). Two sets have the same **cardinality** if their members can be paired off exactly, with none left over — the way you could tell that a theatre is full without counting, by seeing that every seat has exactly one person.

- A set that can be matched with the natural numbers 1, 2, 3… is **countably infinite**; its size is **ℵ₀** ("aleph-null"). The even numbers, the integers and, surprisingly, all the fractions are countable. The infinite hotel thought experiment in [[math-infinity-hilbert]] dramatises this.
- The **real numbers** are **uncountable**: any list misses some. Their cardinality is called the **continuum**, *c*, and equals 2^ℵ₀.
- **Cantor's theorem** says that for *any* set, the set of all its subsets (its **power set**) is strictly bigger. So there is no largest infinity: ℵ₀ < 2^ℵ₀ < 2^(2^ℵ₀) < …

Cantor also built **ordinal numbers**, which measure the length of well-ordered sequences: after 0, 1, 2… comes **ω**, then ω + 1, ω + 2, …, ω·2, ω², and on through dizzying heights. The **alephs** ℵ₀, ℵ₁, ℵ₂… list the infinite cardinals in order. Whether the continuum equals ℵ₁ — Cantor's **continuum hypothesis** — he could never prove; it turned out to be independent of the standard axioms ([[math-infinity-continuum]]).

## Reception: paradise or disease?

Cantor's work met fierce resistance. **Leopold Kronecker**, an influential Berlin mathematician, held that only constructions from the whole numbers were legitimate and opposed Cantor's appointments and publications. **Henri Poincaré** reportedly regarded set theory as a malady from which mathematics would recover. Cantor suffered repeated episodes of severe depression from 1884 onwards and spent periods in a sanatorium; historians debate how far professional conflict contributed. He was a devout Lutheran who believed his transfinite numbers were revealed to him, corresponded with Catholic theologians, and identified the **Absolute infinite** — beyond every transfinite number — with God.

Others embraced the theory. **David Hilbert**, defending it in his 1925 lecture "On the Infinite", declared: "No one shall expel us from the paradise that Cantor has created."

## The paradoxes and the axioms

The paradise had snakes. **Cesare Burali-Forti** (1897) found that the collection of all ordinals leads to contradiction; Cantor himself saw that "the set of all sets" cannot have a cardinality; and **Russell's paradox** (1901–1902) showed that unrestricted set formation is inconsistent ([[math-logic-russell]]). The response was **axiomatic set theory**: **Ernst Zermelo**'s axioms of 1908, strengthened by **Abraham Fraenkel** and **Thoralf Skolem** in 1922, became **ZFC** — Zermelo–Fraenkel set theory with the Axiom of Choice ([[math-infinity-zfc]]). Within ZFC, numbers, functions, spaces and nearly every other mathematical object can be defined as sets.

## Key terms

- **Set** — a collection of objects (its members or elements); ∈ means "is a member of".
- **Bijection** — a one-to-one pairing between two sets with nothing left over.
- **Cardinality** — the size of a set, defined by bijection.
- **Countable / uncountable** — matchable with the natural numbers / not.
- **ℵ₀** — the cardinality of the natural numbers, the smallest infinity.
- **Power set** — the set of all subsets of a set.
- **Ordinal** — a number measuring position in a well-ordered sequence (ω, ω + 1, …).
- **Continuum** — the cardinality of the real numbers.
- **Potential vs actual infinity** — Aristotle's distinction between an endless process and a completed infinite whole.

## Criticisms and debates

**Do completed infinities exist?** **Finitists** and **constructivists** say no, or that mathematics should not depend on them. **L. E. J. Brouwer**'s **intuitionism** treated the infinite as always potential and rejected proofs that assert existence without construction. **Ludwig Wittgenstein** was deeply sceptical of Cantor's diagonal argument. Most working mathematicians accept ZFC, but **constructive mathematics** has revived through computer science, where a proof that gives a construction can be run as a program.

**Is set theory the right foundation?** Category theory and type theory have been proposed as alternatives, and some philosophers argue that the independence of questions like the continuum hypothesis shows there is no single "universe of sets" at all.

## Legacy and why it matters now

Set theory supplies the vocabulary of modern mathematics: functions, relations, topology, measure and probability theory are all built from sets. Cantor's ideas also set limits on computation: there are only countably many computer programs but uncountably many functions from numbers to numbers, so most functions can never be computed — a counting argument behind Turing's results. Infinity remains a live question in physics and cosmology too, from whether space is infinite to debates about infinitely many universes. Cantor turned the infinite from a theological mystery into a working tool, without ever making it less strange.

## Threads

- [[godel]] — Paradoxes in set theory spurred the search for secure foundations that Gödel showed could never be complete.
- [[math-chaos-fractals]] — The Cantor set, built by endlessly removing middle thirds, is one of the first fractals.
- [[sublime]] — Romantic art treated the infinite as overwhelming awe; Cantor made it something one could calculate with.
- [[monotheism]] — Cantor identified the Absolute infinite with God and corresponded with theologians about his transfinite numbers.
- [[multiverse]] — Multiverse theories in cosmology face the problem of comparing and counting infinitely many universes.
- [[atomism-void]] — The atomists posited infinite atoms in an infinite void; Aristotle's denial of actual infinity was partly a reply.
