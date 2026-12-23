---
title: "Algebra: from al-jabr to abstract structures"
summary: How the art of solving for an unknown grew, across Babylon, India, China, Baghdad and Europe, into the study of structure and symmetry itself.
order: 10
---

**Algebra** began as the art of finding an unknown quantity from what is known about it, and became, over four thousand years, the study of **structure**: the rules by which numbers, symmetries and other objects combine. The word comes from the Arabic *al-jabr*, "restoration" or "the setting of broken parts", in the title of a book written in Baghdad around 820 CE by **Muḥammad ibn Mūsā al-Khwārizmī**. School algebra — letters standing for numbers, equations to be solved — is only the first chapter. Modern **abstract algebra** studies groups, rings, fields and vector spaces, and it underpins physics, cryptography, coding and computing.

## Who and when

Algebra has no single birthplace; it grew in several civilisations, often independently.

- **Babylon (c. 1800–1600 BCE).** Clay tablets in cuneiform pose problems equivalent to quadratic equations ("I added the area and the side of my square…") and solve them by a step-by-step recipe that amounts to **completing the square**, justified by cutting and pasting areas.
- **Egypt.** The **Rhind Papyrus** (copied by the scribe Ahmes around 1550 BCE) solves linear "*aha*" problems — find a quantity which, with a fraction of itself added, makes a given number — by **false position**: guess, check, then scale.
- **Greece.** Euclid's *Elements* (c. 300 BCE) handles equations as geometry ("geometric algebra"). **Diophantus of Alexandria** (probably 3rd century CE) wrote the *Arithmetica*, which introduced abbreviations for the unknown and its powers — **syncopated** algebra — and sought rational solutions to equations now called **Diophantine**.
- **China.** *The Nine Chapters on the Mathematical Art* (*Jiuzhang suanshu*, compiled by around the 1st century CE, with commentary by **Liu Hui** in 263) solves systems of linear equations in its eighth chapter, *fangcheng* ("rectangular arrays"), by arranging coefficients in a grid of counting rods and eliminating — essentially the method Europeans call **Gaussian elimination** — with explicit rules for negative numbers. In the 13th century **Qin Jiushao** (*Mathematical Treatise in Nine Sections*, 1247) solved polynomial equations numerically by a method equivalent to Horner's and gave a general procedure for simultaneous remainders (the **Chinese remainder theorem**); **Li Ye** (1248) and **Zhu Shijie** (1303) developed the ***tian yuan shu***, the "celestial element" notation for an unknown, which Zhu extended to four unknowns.
- **India.** **Brahmagupta**'s *Brāhmasphuṭasiddhānta* (628) gave a general rule for quadratic equations, worked with negative numbers and zero (see [[zero]]), and solved equations of the form Nx² + 1 = y² for particular cases. **Bhāskara II**'s *Bījagaṇita* (1150), "seed-counting", refined the **chakravāla** ("cyclic") method — first described by **Jayadeva** — for solving them in general, centuries before Europeans.
- **The Islamic world.** Al-Khwārizmī (c. 780–850), working at the **House of Wisdom** under the caliph al-Maʾmūn, made algebra an independent discipline. **Abū Kāmil** (c. 850–930) handled irrational coefficients; **al-Karajī** (c. 953–1029) developed the arithmetic of polynomials; **al-Samawʾal** (c. 1130–1180), in *al-Bāhir* ("The Dazzling"), worked with negative exponents and divided polynomials. **Omar Khayyām** (1048–1131) classified cubic equations and solved them by intersecting conic sections, and **Sharaf al-Dīn al-Ṭūsī** (c. 1135–1213) analysed when cubics have positive roots. See [[islamic-golden-age]].
- **Renaissance Europe.** Translations of al-Khwārizmī (Robert of Chester, 1145) and Fibonacci's *Liber Abaci* (1202) carried algebra to Europe. Italian *maestri d'abaco* developed it in commercial schools, and in the 16th century **del Ferro, Tartaglia, Cardano and Ferrari** solved the cubic and quartic. See [[solving-the-cubic]].
- **Symbolic algebra.** **François Viète** (*In artem analyticem isagoge*, 1591) used letters for both unknowns and known parameters, and **René Descartes** (*La Géométrie*, 1637) fixed the convention still used today: x, y, z for unknowns, a, b, c for constants.
- **Modern algebra.** **Lagrange** (1770–71), **Ruffini** (1799), **Abel** (1824) and **Évariste Galois** (around 1830) asked *why* some equations can be solved by formula and others cannot, inventing **group theory**. **Arthur Cayley**, **Camille Jordan**, **Felix Klein**, **Sophus Lie**, **Richard Dedekind**, **David Hilbert** and above all **Emmy Noether** turned algebra into the study of abstract structures, codified in **Bartel van der Waerden**'s *Moderne Algebra* (1930–31).

## The core idea

Algebra's power lies in **treating the unknown as if it were known**. Instead of guessing, you name the quantity you seek, write down the relations it must satisfy, and transform those relations by rules that keep them true until the unknown stands alone.

Historians describe three stages of notation: **rhetorical** algebra, written entirely in words (Babylon, al-Khwārizmī); **syncopated** algebra, with abbreviations (Diophantus, Brahmagupta, the Chinese counting-rod arrays); and **symbolic** algebra, with letters and signs (Viète, Descartes). Symbolism made general reasoning possible: one formula covers infinitely many problems.

The second great shift came in the 19th century. Mathematicians stopped asking only "what is x?" and started asking "what rules does this system of objects obey?" A **group** is any collection with an operation that is associative, has an identity element and has inverses — whether the objects are numbers, rotations of a square, shuffles of a deck or symmetries of a molecule. Results proved for groups in general then hold for every example at once. This move to **abstraction** is algebra's defining modern idea.

## How it works: the main structures

- **Equations and polynomials.** A polynomial is a sum of powers of x with coefficients. The **fundamental theorem of algebra** — proved, with a gap, by **Carl Friedrich Gauss** in his 1799 doctoral thesis and more completely later — says every polynomial of degree n has n roots among the **complex numbers**.
- **Linear algebra.** Systems of linear equations, vectors and **matrices** (a term coined by **James Joseph Sylvester** in 1850; Cayley developed their algebra in 1858). **Seki Takakazu** in Japan (1683) and **Leibniz** in Europe (1693) independently discovered **determinants**.
- **Groups** — the mathematics of symmetry (see [[group-theory]]).
- **Rings** — systems with addition and multiplication, like the integers or polynomials.
- **Fields** — rings in which you can also divide, like the rational, real or complex numbers; **Galois theory** links fields to groups (see [[galois]]).
- **Non-commutative algebras.** **William Rowan Hamilton**'s **quaternions** (1843), in which a × b need not equal b × a, showed that the familiar rules of arithmetic are choices, not necessities. **George Boole** (1847, 1854) built an algebra of logic (see [[symbolic-logic]]).

## Key terms

- **Unknown** — the quantity sought, written x since Descartes.
- **Coefficient** — a known number multiplying a power of the unknown.
- **Degree** — the highest power in a polynomial: linear (1), quadratic (2), cubic (3), quartic (4), quintic (5).
- **Root** — a value that makes a polynomial equal zero.
- **Solution by radicals** — a formula using only arithmetic and roots (square roots, cube roots…), like the quadratic formula.
- **Complex number** — a number a + bi where i² = −1.
- **Group** — a set with an associative operation, an identity and inverses.
- **Ring / field** — structures with two operations; in a field every non-zero element can be divided by.
- **Isomorphism** — a structure-preserving match between two systems, showing they are "the same" algebraically.
- **Abstract algebra** — the study of such structures for their own sake.

## Criticisms and debates

Historians argue over **who "founded" algebra**. Older European histories called Diophantus "the father of algebra"; many now give that title to al-Khwārizmī, because he treated equations systematically as a discipline in their own right, while Diophantus solved clever individual problems. Others stress that Babylonian, Indian and Chinese mathematicians reached algebraic methods independently, and that the "Greek miracle" story long hid this. The term "**geometric algebra**" for Euclid's work is itself contested: some historians argue it projects modern algebra onto Greek geometry.

There are debates too about interpretation. Some scholars read Sharaf al-Dīn al-Ṭūsī's analysis of cubics as using something like the derivative; others think this over-modernises him. The priority dispute between Tartaglia and Cardano still colours accounts of the cubic.

In teaching, abstract algebra's rise prompted the 1960s "**New Math**" reforms, which introduced sets and structures to schoolchildren and were widely judged a failure, sharpening a lasting debate about how abstract school mathematics should be.

## Legacy and why it matters now

Algebra is the working language of science. Linear algebra runs search engines, computer graphics and the neural networks behind modern [[artificial-intelligence]], which are at heart enormous matrix calculations. Group theory classifies crystals and molecular symmetries in chemistry and the fundamental particles of the [[standard-model]]. Finite fields make **error-correcting codes** possible, protecting data on phones and spacecraft, and algebraic structures such as **elliptic curves** secure online banking. Andrew Wiles's 1994–95 proof of **Fermat's Last Theorem** used Galois theory at its core. The word **algorithm** itself comes from a Latinised form of al-Khwārizmī's name — a reminder that the step-by-step reasoning computers now perform began in 9th-century Baghdad.

## Threads

- [[islamic-golden-age]] — Algebra was one of the signature achievements of the Islamic Golden Age, from al-Khwārizmī's Baghdad to Omar Khayyām's Isfahan.
- [[algorithms]] — The word "algorithm" comes from al-Khwārizmī's name, and his recipes for solving equations are early algorithms.
- [[standard-model]] — The Standard Model is built on symmetry groups, the abstract structures algebra developed in the 19th century.
- [[large-language-models]] — Large language models are vast compositions of matrix multiplications: linear algebra at industrial scale.
- [[renaissance]] — The race to solve the cubic in 16th-century Italy was part of the Renaissance revival and rivalry of learning.
- [[information-theory]] — Error-correcting codes that make Shannon's limits achievable are built from the algebra of finite fields.
- [[chemical-bonding]] — Chemists use group theory to classify molecular symmetry, which predicts how orbitals combine and which spectral lines appear.
