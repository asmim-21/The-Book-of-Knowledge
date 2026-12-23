---
title: Euclidean geometry & proof
summary: "Euclid's Elements: build all of geometry from a few axioms by step-by-step proof."
order: 1
---

Few books have shaped how people think as deeply as the *Elements* of **Euclid of Alexandria**. Written around 300 BCE, it took the scattered geometry of earlier Greek thinkers and rebuilt it as a single chain of reasoning: start from a handful of definitions and assumptions, then prove everything else, one step at a time, with nothing taken on trust. That pattern — **axioms, then deductive proof** — became the model of certain knowledge for philosophers, scientists and theologians for more than two thousand years, and it is still how pure mathematics is written today.

## Who and when

Almost nothing is known about Euclid the person. He worked in **Alexandria** during the reign of **Ptolemy I** (r. 305–282 BCE), probably at or near the newly founded Museum and Library. The later commentator **Proclus** (5th century CE) tells the story that when Ptolemy asked for an easier path through geometry, Euclid replied that there is no "royal road" — an anecdote that is charming but impossible to verify.

Euclid was a compiler and organiser as much as an inventor. Earlier work went into the *Elements*: **Thales** and the **Pythagoreans** in the 6th–5th centuries BCE; **Hippocrates of Chios**, who wrote a lost *Elements* around 440 BCE; **Theaetetus**, whose study of irrational lengths underlies Book X and whose work on the regular solids feeds Book XIII; and **Eudoxus of Cnidus**, whose theory of proportion (Book V) and **method of exhaustion** (Book XII) let Greek mathematicians handle incommensurable magnitudes and curved figures rigorously. Euclid's achievement was to weld all of this into a single logical system.

## What the *Elements* contains

The work has **thirteen books** and some 465 propositions:

- **Books I–IV** — plane geometry: triangles, parallels, areas, circles and inscribed polygons. Book I opens with the construction of an equilateral triangle (I.1) and closes with the **Pythagorean theorem** (I.47) and its converse (I.48).
- **Book II** — so-called **geometric algebra**: identities such as (a + b)² = a² + 2ab + b², stated and proved as facts about rectangles and squares.
- **Book V** — Eudoxus's general theory of ratio and proportion.
- **Book VI** — similar figures, including the division of a line in "extreme and mean ratio", later called the golden ratio.
- **Books VII–IX** — number theory: the **Euclidean algorithm** for the greatest common divisor (VII.1–2), properties of primes, the **infinitude of primes** (IX.20) and a recipe for perfect numbers (IX.36).
- **Book X** — a long classification of irrational lengths.
- **Books XI–XIII** — solid geometry, volumes by exhaustion, and finally the construction of the five regular (**Platonic**) solids, with a proof that there are no others.

## The core idea: the axiomatic method

Book I begins with 23 **definitions** ("a point is that which has no part"), five **postulates** specific to geometry and five **common notions** true of any magnitudes ("things equal to the same thing are also equal to one another"). From these alone, every proposition is derived. Each proof cites earlier results, so the whole book forms a dependency tree rooted in a few starting assumptions (see [[postulates]]).

Several features make this new and powerful:

- **Generality.** A proof about "a triangle" covers every triangle that could ever be drawn, not just the one in the diagram.
- **Construction.** Euclid's existence proofs are constructions with an unmarked straightedge and compass; to show something exists is to show how to make it (see [[ruler-and-compass-constructions]]).
- **Economy.** Euclid delays using the fifth postulate, about parallels, until Proposition I.29, as though aware it was the least obvious of his assumptions — the seed of [[non-euclidean-geometry|non-Euclidean geometry]].
- **Reductio ad absurdum.** Many proofs assume the opposite of what is to be shown and derive a contradiction, as in the proof that there are infinitely many primes ([[infinitude-of-primes]]).

The method owes much to **Aristotle**, whose *Posterior Analytics* described a demonstrative science as one built from indemonstrable first principles. Euclid gave that ideal its most complete working example.

## How the *Elements* travelled

The text we read descends mostly from the edition of **Theon of Alexandria** (4th century CE), until **François Peyrard** found an older, pre-Theonine manuscript in the Vatican library in 1808; **Johan Ludvig Heiberg**'s critical edition (1883–88) remains the scholarly standard.

The *Elements* reached the medieval world through Arabic. **Al-Hajjaj ibn Yusuf** translated it around 800 in Baghdad, and **Ishaq ibn Hunayn**'s translation, revised by **Thabit ibn Qurra**, followed later in the 9th century. Islamic mathematicians such as **Ibn al-Haytham**, **Omar Khayyam** and **Nasir al-Din al-Tusi** wrote commentaries, especially on the troublesome parallel postulate. **Adelard of Bath** made a Latin version from the Arabic in the 12th century, and **Erhard Ratdolt** printed the first edition in Venice in 1482. In 1607 the Jesuit **Matteo Ricci** and the scholar-official **Xu Guangqi** translated the first six books into Chinese as *Jihe yuanben*, coining Chinese geometric terms still in use. By the 19th century the *Elements* was standard schooling across the British Empire; Abraham Lincoln famously studied it to learn what "demonstrate" meant.

## Geometry beyond Greece

Euclid did not invent geometry. Babylonian scribes knew Pythagorean triples about 1,800 BCE; the Indian *Śulba Sūtras* gave rules for building fire altars that include the diagonal rule; and Chinese texts such as the *Zhoubi suanjing* and the *Nine Chapters on the Mathematical Art* contain the **gougu** theorem, later proved by dissection in **Liu Hui**'s commentary of 263 CE (see [[pythagorean-theorem-across-cultures]]). These traditions were often more computational and practical. What was distinctive about the Greek line was its obsession with proof from stated axioms, rather than rules justified by use.

## Key terms

- **Axiom / postulate** — a statement assumed without proof as a starting point; Euclid distinguished geometric *postulates* from general *common notions*.
- **Proposition** — a stated result, either a *theorem* (something to prove) or a *problem* (something to construct).
- **Deduction** — reasoning in which the conclusion follows necessarily from the premises.
- **Reductio ad absurdum** — proof by showing that the denial of a claim leads to contradiction.
- **Q.E.D.** — *quod erat demonstrandum*, "which was to be shown", the Latin rendering of Euclid's closing formula.
- **Method of exhaustion** — Eudoxus's technique of trapping a curved area or volume between ever-closer polygonal approximations.
- **Pons asinorum** — "bridge of asses", Proposition I.5 (base angles of an isosceles triangle are equal), traditionally where weak students stumbled.

## Criticisms and debates

Euclid's system is not as airtight as its reputation. Proposition I.1 assumes that two circles drawn in the construction actually intersect, which nothing in the axioms guarantees. He relies on the diagram for facts about "betweenness" and which side of a line a point lies on, and he uses superposition — moving one figure onto another — without ever stating it as a principle. In 1882 **Moritz Pasch** identified one such missing axiom about lines crossing triangles, and in 1899 **David Hilbert**'s *Grundlagen der Geometrie* rebuilt Euclidean geometry with about twenty carefully stated axioms, filling the gaps.

A deeper debate concerned the status of the axioms themselves. For centuries they were taken as self-evident truths about space. The discovery of consistent geometries in which the parallel postulate fails showed that the axioms are choices, and that which geometry fits physical space is an empirical question. This shift — from axioms as truths to axioms as definitions of a structure — set the stage for modern formalism, Hilbert's programme and ultimately [[godel-incompleteness|Gödel's incompleteness theorems]].

Educators have also argued about Euclid. Nineteenth-century reformers in Britain's Association for the Improvement of Geometrical Teaching (founded 1871) complained that rote memorisation of Euclid's proofs crushed understanding; others defended the *Elements* as the finest training in logical thought ever devised.

## Legacy and why it matters now

The *Elements* is often said to be one of the most widely printed books after the Bible, though precise counts are impossible. Its form was imitated far outside mathematics: **Isaac Newton** set out the *Principia* (1687) as definitions, axioms and propositions; **Spinoza** wrote his *Ethics* "in geometrical order"; and the very idea of a "self-evident" starting truth entered political and moral argument.

Today Euclidean geometry is the default geometry of engineering drawings, computer graphics and everyday space, and its theorems still underpin surveying, navigation and architecture. More importantly, Euclid's way of working — say exactly what you assume, then prove — is what makes a mathematical result trustworthy. Every modern proof, whether checked by a referee or by a computer proof assistant, follows the template he made famous.

## Threads

- [[linear-perspective]] — Alberti built Renaissance perspective on Euclid's geometry of vision.
- [[relativity]] — Non-Euclidean geometry, once a curiosity, became the shape of spacetime in general relativity.
- [[golden-ratio]] — Euclid defined the golden ratio as the 'extreme and mean ratio'.
- [[spinoza-god-or-nature]] — Spinoza set out his *Ethics* in Euclid's format of definitions, axioms and propositions.
- [[newtonian-mechanics]] — Newton modelled the *Principia* on Euclid and proved many results with classical geometry rather than calculus.
- [[islamic-golden-age]] — Baghdad's translators preserved the *Elements*, and Islamic mathematicians probed its parallel postulate.
- [[syllogism]] — Aristotle's theory of demonstration from first principles is the logical ideal Euclid's axiomatic method realised.
- [[symbolic-logic]] — Hilbert's rigorous re-axiomatisation of geometry fed the push to formalise all mathematics in symbolic logic.
- [[algebra]] — Euclid's Book II "geometric algebra" was the language Islamic algebraists such as Khayyam used to prove their solutions.
