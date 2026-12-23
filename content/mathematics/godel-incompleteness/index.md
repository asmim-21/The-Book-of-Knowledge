---
title: Gödel's incompleteness
summary: Any consistent system rich enough for arithmetic contains true statements it can never prove.
order: 7
---

In 1931 a 25-year-old Austrian logician, **Kurt Gödel**, published a paper of about twenty-five pages that changed what mathematicians believe their subject can achieve. It showed that no single set of rules, however carefully chosen, can capture every truth about the ordinary whole numbers. Mathematics, it turned out, is permanently open: there will always be true statements beyond the reach of any given system of proof.

## Who and when

Gödel was born in 1906 in Brno (then Brünn, in Austria-Hungary, now in the Czech Republic) and studied at the **University of Vienna**, where he attended meetings of the **Vienna Circle**, the group of philosophers and scientists around Moritz Schlick who championed logical positivism. His doctoral thesis of 1929 proved the **completeness theorem** for first-order logic: every statement that is true in all interpretations of a set of axioms can be formally proved from them. That result seemed to support the optimism of the age.

His next result undid it. Gödel announced his **first incompleteness theorem** almost in passing at a conference in **Königsberg** in September 1930, and published it in 1931 in the journal *Monatshefte für Mathematik und Physik* under the title *Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I* ("On formally undecidable propositions of *Principia Mathematica* and related systems I"). The irony of timing is famous: at the same Königsberg meeting **David Hilbert**, the leading mathematician of his generation, gave a radio address ending with the slogan *Wir müssen wissen — wir werden wissen* ("We must know — we will know"). Gödel had just shown that, in one precise sense, we cannot.

**John von Neumann**, who heard the announcement, quickly saw a further consequence — the **second incompleteness theorem** — only to find Gödel had already proved it. Gödel later moved to the **Institute for Advanced Study** in Princeton (permanently from 1940), where he became a close friend of Albert Einstein. He died in Princeton in 1978.

## The background: Hilbert's programme

By 1900 mathematics had been shaken by paradoxes in the theory of sets, above all **Russell's paradox** (see [[russell-paradox]]). Bertrand Russell and Alfred North Whitehead responded with the three-volume *Principia Mathematica* (1910–13), an attempt to derive mathematics from pure logic. Hilbert proposed a different rescue, now called **Hilbert's programme**: write all of mathematics as a **formal system** — a fixed list of symbols, axioms and mechanical rules of inference — and then prove, using only simple "finitary" reasoning, that the system is

- **complete** — every mathematical statement can be either proved or disproved within it;
- **consistent** — it never proves a contradiction; and
- **decidable** — there is a mechanical procedure that settles whether any given statement is provable (the *Entscheidungsproblem*, posed by Hilbert and Wilhelm Ackermann in 1928).

Gödel's theorems destroyed the first two hopes; Alonzo Church and Alan Turing destroyed the third in 1936.

## The core idea

The first theorem says, roughly: **any consistent formal system strong enough to express basic arithmetic contains a statement that is true but cannot be proved within the system.** The second says: **such a system cannot prove its own consistency.**

The key trick is **self-reference without paradox**. The ancient **liar paradox**, credited to the Greek philosopher Eubulides of Miletus, is the sentence "This sentence is false" — if true, it is false, and vice versa. Gödel replaced *truth* with *provability*. He built, inside arithmetic, a sentence G that in effect says "G is not provable in this system". If the system proved G, it would prove something false, so (being consistent) it cannot. Therefore G is unprovable — which is exactly what G says, so G is true. Truth and provability come apart.

## How it works

The construction has three steps, explained further in [[first-incompleteness-theorem]].

1. **Gödel numbering.** Every symbol, formula and proof is given a unique whole number, using the uniqueness of prime factorisation. Statements *about* formulas become statements *about* numbers — so arithmetic can talk about itself.
2. **Representing provability.** Gödel showed that the relation "x is the number of a proof of the formula numbered y" can be defined by an arithmetic formula, using what are now called **primitive recursive functions**.
3. **The diagonal lemma.** A diagonal construction — related to Cantor's diagonal argument for uncountable sets — produces a formula that refers to its own Gödel number, giving the self-referential sentence G.

Gödel's original proof assumed a slightly stronger condition called **ω-consistency**; in 1936 **J. Barkley Rosser** sharpened it ("Rosser's trick") so that plain consistency suffices.

## Key arguments and examples

- **Peano arithmetic** (PA), the standard axioms for the natural numbers formulated by Giuseppe Peano in 1889, is incomplete, and so is every consistent, effectively listed extension of it — including **ZFC** set theory, the usual foundation of modern mathematics (see [[zfc]]).
- Adding G as a new axiom does not help: the enlarged system has its own new Gödel sentence. Incompleteness cannot be patched.
- For decades unprovable statements looked artificial. Then natural examples appeared: the **Paris–Harrington theorem** (1977), a statement in combinatorics true but unprovable in PA; and **Goodstein's theorem**, about sequences of numbers that grow enormously yet always return to zero, shown unprovable in PA by Laurie Kirby and Jeff Paris in 1982.
- **Hilbert's tenth problem** — find an algorithm to decide whether any polynomial equation has whole-number solutions — was shown impossible in 1970 by **Yuri Matiyasevich**, completing work by Martin Davis, Hilary Putnam and Julia Robinson. Incompleteness reaches into ordinary algebra.
- **Alfred Tarski**'s undefinability theorem (1933–36) adds that arithmetic truth cannot even be *defined* inside arithmetic.

## Key terms

- **Formal system** — a language plus axioms and mechanical inference rules.
- **Consistent** — never proves both a statement and its negation.
- **Complete** — proves or refutes every statement in its language.
- **Gödel sentence** — the constructed statement that asserts its own unprovability.
- **Gödel numbering** — coding symbols and proofs as numbers.
- **Undecidable (independent)** — neither provable nor refutable in a given system.
- **ω-consistency** — a stronger consistency condition used in Gödel's original proof.
- **Hilbert's programme** — the 1920s plan to secure mathematics by finitary consistency proofs.

## Criticisms, misreadings and debates

The theorems are among the most misquoted results in science. They do **not** say that "everything is relative", that mathematics is unreliable, or that any system whatever is incomplete. They apply only to formal systems that are consistent, effectively axiomatised and strong enough to encode arithmetic. Very weak systems, and some complete theories such as Tarski's axioms for elementary geometry and real algebra, are untouched. The logician **Torkel Franzén** wrote a whole book, *Gödel's Theorem: An Incomplete Guide to Its Use and Abuse* (2005), cataloguing loose applications to theology, law and literary theory.

Genuine debates remain. **Philosophers of mathematics** disagree about what "true but unprovable" means: Gödel himself was a committed **mathematical Platonist**, believing numbers exist independently of us and that we grasp truths about them by a kind of intuition, so the Gödel sentence is simply a truth we can see. Formalists and constructivists are more cautious about talk of truth beyond proof. A second debate, over whether the theorems show that human minds are not machines, is covered in [[lucas-penrose-argument]]. Finally, **Gerhard Gentzen** proved the consistency of arithmetic in 1936 using a principle (transfinite induction up to the ordinal ε₀) stronger than Hilbert's finitary methods — so whether Hilbert's programme was wholly killed or only transformed is itself discussed (see [[second-incompleteness-theorem]]).

## Legacy and why it matters now

Gödel's paper founded modern **mathematical logic**, including **proof theory**, **model theory** and **recursion theory** (computability). His technique of coding statements as numbers is essentially the idea that programs are data, which sits underneath the stored-program computer and the theory of [[algorithms]]. The direct descendant, **Turing's halting problem** ([[entscheidungsproblem]]), tells software engineers that no program can perfectly check every other program for bugs. In computer science, results on what can and cannot be verified, and in AI safety, worries about systems reasoning about themselves, still use Gödelian self-reference.

Gödel's broader legacy is a picture of knowledge as necessarily open-ended. Any system of rules we write down is outrun by the truths it is trying to capture. Mathematicians still prove new theorems every day; Gödel simply showed that the work can never be finished. His later contributions were equally strange and deep: a solution to Einstein's equations of general relativity (1949) describing a rotating universe in which time travel is possible in principle, and, with Paul Cohen, the proof that the **continuum hypothesis** cannot be settled by the standard axioms (see [[continuum-hypothesis]]).

## Threads

- [[computability]] — Turing's unsolvable halting problem is a computing cousin of Gödel's incompleteness.
- [[mind-body-problem]] — Roger Penrose argues Gödel shows human minds aren't just algorithms — most logicians disagree.
- [[relativity]] — Gödel found a 1949 solution to Einstein's field equations describing a rotating universe with closed time-like loops, a gift for Einstein's 70th birthday.
- [[philosophy-of-science]] — Incompleteness fed the Vienna Circle's own crisis: no formal system can capture all mathematical truth, weakening the dream of a complete logical language for science.
- [[plato]] — Gödel was a mathematical Platonist, holding that unprovable truths are still facts about an independent realm of numbers.
- [[algorithms]] — Gödel numbering, which turns formulas into numbers, anticipates treating programs as data.
- [[chaos-theory]] — Both incompleteness and chaos are 20th-century discoveries of built-in limits: one to proof, the other to prediction.
- [[artificial-intelligence]] — Self-reference arguments from Gödel recur in debates about whether AI systems can verify or reason reliably about themselves.
