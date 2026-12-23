---
title: Symbolic logic
summary: Boole and Frege turned reasoning into algebra — true/false as 1/0.
order: 5
---

**Symbolic logic** (also called **formal** or **mathematical logic**) is the study of valid reasoning using precise artificial languages instead of everyday words. Its central insight is that whether an argument is valid depends only on its **form** — the pattern of "and", "or", "not", "if… then", "all" and "some" — and not on what it happens to be about. Once that form is written in symbols, reasoning can be checked, and even carried out, by mechanical rules. In the nineteenth and early twentieth centuries this idea transformed logic from a branch of philosophy into a branch of mathematics, and then, almost by accident, gave us the digital computer.

## Who and when

The dream is old. **Gottfried Wilhelm Leibniz** (1646–1716) imagined a *characteristica universalis*, a universal symbolic language, and a *calculus ratiocinator* that would let disputants settle arguments by saying "let us calculate". He sketched parts of it but never published a working system.

The real breakthrough came in Britain in 1847, when **Augustus De Morgan** published *Formal Logic* and **George Boole** published *The Mathematical Analysis of Logic*. Boole, a largely self-taught schoolmaster who became professor at Queen's College Cork, followed it with *An Investigation of the Laws of Thought* (1854), which treated logic as an algebra whose variables stand for classes or propositions and take only two values, 1 and 0 (see [[boolean-algebra]]). **William Stanley Jevons**, **John Venn** (whose diagrams appeared in 1880) and the American **Charles Sanders Peirce** refined Boole's algebra. Peirce, with his student O. H. Mitchell, independently introduced quantifiers in the 1880s.

The decisive step was **Gottlob Frege**'s *Begriffsschrift* ("concept-script", 1879), written at Jena. Frege invented **predicate logic** with **quantifiers** ("for all", "there exists"), which could express the inner structure of mathematical statements for the first time (see [[frege-concept-script]]). Frege's aim was **logicism**: to show that arithmetic is nothing but logic. **Giuseppe Peano** gave arithmetic its standard axioms in 1889 and much of the notation we still use, including the symbol ∈ for set membership. **Bertrand Russell** discovered a paradox that wrecked Frege's system in 1902 and, with **Alfred North Whitehead**, tried to rebuild the project in the three volumes of *Principia Mathematica* (1910–1913) (see [[russell-paradox]]).

The twentieth century then turned logic on itself. **David Hilbert** proposed proving the consistency of mathematics by finite, mechanical means (Hilbert's programme). **Kurt Gödel** proved the **completeness theorem** for first-order logic in his 1929 doctoral thesis, published in 1930, and then his famous **incompleteness theorems** in 1931 ([[godel-incompleteness]]). **Alfred Tarski** defined truth for formal languages in 1933, and **Alonzo Church** and **Alan Turing** (1936) made the notion of a mechanical procedure exact.

## The core idea

Ordinary language hides logical structure. "Nobody is in the room" looks grammatically like "Sarah is in the room", but "nobody" is not a name for someone. Symbolic logic exposes structure by translation:

- **Propositional logic** treats whole statements as atoms (*p*, *q*) joined by **connectives**: ¬ (not), ∧ (and), ∨ (or), → (if… then), ↔ (if and only if).
- **Predicate (first-order) logic** splits statements into **predicates** and **terms** and adds the **quantifiers** ∀ ("for every") and ∃ ("there is"). "Every number has a successor" becomes ∀*x* ∃*y* (*y* = *x* + 1).
- **Higher-order logics** let quantifiers range over properties and sets, not only individuals.

A **formal system** then specifies three things: a vocabulary of symbols, rules for building well-formed formulas, and **rules of inference** (such as *modus ponens*: from *p* and *p* → *q*, infer *q*) that turn axioms into theorems. A **proof** is a finite list of formulas, each an axiom or following from earlier lines by a rule. Because the rules look only at shapes of symbols, a proof can be checked without understanding what it means — which is exactly why a machine can check it.

## How it works: syntax and semantics

Modern logic distinguishes two sides of a system. **Syntax** is about symbols and proofs (what can be *derived*, written ⊢). **Semantics** is about meaning and truth in an interpretation or **model** (what *follows*, written ⊨). For propositional logic, semantics can be laid out in a **truth table**, an idea made standard by **Ludwig Wittgenstein**'s *Tractatus Logico-Philosophicus* (1921) and, independently, **Emil Post** (1921). A formula that comes out true on every row, such as *p* ∨ ¬*p*, is a **tautology**.

The great early results connect the two sides. **Soundness** says everything provable is true in all models; **completeness** (Gödel, 1930) says that in first-order logic everything true in all models is provable. Incompleteness, by contrast, says that no consistent, mechanically listable set of axioms captures all truths of arithmetic. Logic thus discovered precise limits to its own power.

## Logic beyond Europe

Formal reasoning was not a European invention. In India the **Nyāya** school analysed inference (*anumāna*) into a five-step pattern, Buddhist logicians **Dignāga** and **Dharmakīrti** developed theories of valid reasons, and **Gaṅgeśa**'s fourteenth-century Navya-Nyāya built a precise technical language. In China the **Mohist** canons studied disputation and definition. In the Islamic world **al-Fārābī** and **Ibn Sīnā** (Avicenna) extended Aristotle's logic, Avicenna developing an influential temporal and modal logic. These traditions are explored in [[logic-in-india]]. What made the nineteenth-century European turn distinctive was its use of algebraic notation and its fusion with the foundations of mathematics.

## Key terms

- **Validity** — an argument is valid if the conclusion cannot be false when all premises are true.
- **Connective** — a symbol joining statements: not, and, or, if–then.
- **Quantifier** — ∀ ("all") or ∃ ("some"), binding a variable.
- **Formal system** — symbols, formation rules, axioms and rules of inference.
- **Soundness / completeness** — provable implies true / true implies provable.
- **Consistency** — no contradiction can be derived.
- **Decidability** — a mechanical procedure can settle every question of a given kind.
- **Logicism** — the thesis (Frege, Russell) that mathematics reduces to logic.
- **Law of excluded middle** — every statement is either true or false (*p* ∨ ¬*p*).

## Criticisms and debates

**Logicism failed in its strong form.** Russell's paradox broke Frege's axioms, and *Principia* needed axioms (of infinity, of reducibility) that did not look like pure logic. Gödel's theorems later showed no single formal system could capture all arithmetic truth.

**Which logic is the right one?** **L. E. J. Brouwer**'s **intuitionism** (from 1907) rejected the law of excluded middle for infinite collections: to assert that something exists, you must be able to construct it. **Arend Heyting** formalised intuitionistic logic in 1930, and it lives on in constructive mathematics and computer science. **Jan Łukasiewicz** introduced a three-valued logic in 1920; **Lotfi Zadeh**'s **fuzzy logic** (from his 1965 paper on fuzzy sets) allows degrees of truth between 0 and 1; **C. I. Lewis** founded modern **modal logic** (necessity and possibility), later given its semantics of "possible worlds" by **Saul Kripke**. **Paraconsistent** logics, defended by **Graham Priest** among others, tolerate some contradictions without everything collapsing into triviality — a position (dialetheism) that remains highly controversial.

**Does formal logic capture real reasoning?** Philosophers of ordinary language and psychologists of reasoning point out that people rarely reason by classical rules, and that "if… then" in English does not behave like the material conditional (→), which counts "if the moon is cheese, then 2 + 2 = 4" as true.

## Legacy and why it matters now

In 1937 **Claude Shannon**'s MIT master's thesis showed that Boole's algebra describes electrical switching circuits exactly. Every microchip is now built from logic gates — AND, OR, NOT — so Boole's 1854 algebra runs, literally, billions of times a second in every phone. Logic also gave computing its theory: Church's lambda calculus underlies functional programming, **type theory** underlies type systems in programming languages, and **Edgar F. Codd**'s relational model of databases (1970), the basis of SQL, rests on first-order logic.

Today **SAT solvers** settle huge logical puzzles in chip design and scheduling, and **proof assistants** such as Coq, Isabelle and Lean check mathematical proofs line by line; the Lean community's *mathlib* library has formalised large parts of undergraduate and research mathematics. Early artificial intelligence was largely "symbolic" — expert systems built from logical rules — before statistical machine learning took the lead; combining the two remains an open research goal. In philosophy, the logic of Frege and Russell shaped analytic philosophy and the Vienna Circle's attempt to rebuild science on logical foundations. Symbolic logic is the point where thinking about thinking became engineering.

## Threads

- [[computability]] — Shannon showed Boolean logic could design switching circuits — the basis of every computer chip.
- [[first-incompleteness-theorem]] — Gödel's incompleteness theorems are statements about formal systems, proved with the very machinery Frege and Russell built.
- [[zfc]] — Logic and axiomatic set theory together became the standard foundations of mathematics.
- [[universal-grammar]] — Chomsky's formal grammars treat language as rule-governed manipulation of symbols, a direct descendant of formal logic.
- [[philosophy-of-science]] — The Vienna Circle's logical positivism tried to rebuild scientific knowledge on Frege and Russell's logic.
- [[artificial-intelligence]] — Early "symbolic" AI ran on hand-written logical rules, the approach that statistical machine learning largely displaced.
- [[buddhism]] — Buddhist thinkers Dignāga and Dharmakīrti built one of India's most sophisticated traditions of logic and epistemology.
