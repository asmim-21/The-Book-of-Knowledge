---
title: Turing machines & computability
summary: Turing defined what it means to compute — and proved some problems can never be solved by any machine.
order: 2
---

**Computability theory** asks a deceptively simple question: which problems can be solved by a mechanical procedure at all, regardless of how much time or memory we allow? Its answer, worked out in the 1930s before a single electronic computer existed, is one of the great intellectual achievements of the twentieth century. It gave a precise definition of "computation", showed that a single **universal machine** could perform any computation whatsoever, and proved that some perfectly well-defined problems are **undecidable** — no algorithm can ever solve them.

## Who and when

The story begins with **David Hilbert**, the leading mathematician of the early twentieth century, who hoped to place all of mathematics on secure, mechanical foundations. In 1928, Hilbert and **Wilhelm Ackermann** posed the ***Entscheidungsproblem*** (German for "decision problem"): is there a definite procedure that can decide, for any statement of formal logic, whether it is provable? Hilbert expected the answer to be yes. In 1931 **Kurt Gödel** dealt the first blow with his **incompleteness theorems**, showing that any consistent formal system rich enough for arithmetic contains true statements it cannot prove (see [[godel-incompleteness]]).

The decisive answer came in 1936 from two people working independently. At Princeton, **Alonzo Church** used his **lambda calculus**, a system of functions and substitution, to show the *Entscheidungsproblem* has no solution. At Cambridge, a 24-year-old fellow of King's College, **Alan Turing** (1912–1954), reached the same conclusion in "On Computable Numbers, with an Application to the *Entscheidungsproblem*" (submitted 1936, published 1937). Turing's approach was more vivid and more persuasive: he imagined a human clerk calculating with pencil and paper, stripped the activity down to its bare essentials, and turned that into an abstract machine. **Emil Post** in New York described a very similar model the same year. Turing then went to Princeton to complete a PhD under Church (1938).

## The core idea

A **Turing machine** has an infinitely long tape divided into cells, each holding a symbol; a **head** that reads and writes one cell at a time and moves left or right; and a finite table of rules saying, for each internal **state** and symbol read, what to write, which way to move and which state to enter next (see [[turing-machine]]). That is all. Yet Turing argued that anything a human computer could do by following rules, such a machine could do.

Turing's second insight was the **universal Turing machine**: a single machine that, given a description of any other machine on its tape, simulates it. Program and data become the same kind of thing — symbols on a tape. This is the theoretical ancestor of the **stored-program computer**, in which software is loaded into the same memory as the data it works on, and the reason one device can run any app.

His third insight was a limit. Using a **diagonal argument** adapted from Georg Cantor, Turing proved that no machine can decide, for every machine and input, whether that machine will eventually halt. This **halting problem** (the name came later, from Martin Davis) is **undecidable** (see [[halting-problem]]). Since a solution to the *Entscheidungsproblem* would solve the halting problem, Hilbert's dream was impossible.

## How the pieces fit together

Church, Turing, Gödel (with his **general recursive functions**, developed with Jacques Herbrand), Post and **Stephen Kleene** had produced several quite different definitions of computation. They were soon proved **equivalent**: exactly the same functions are computable in each. This convergence supports the **Church–Turing thesis** — the claim that these formal models capture everything that is intuitively "effectively calculable" (see [[church-turing-thesis]]).

A system that can simulate a universal Turing machine (given unlimited memory) is called **Turing complete**. Nearly every programming language is, but so, surprisingly, are John Conway's cellular automaton the **Game of Life** (1970), the one-dimensional **Rule 110** automaton (proved by Matthew Cook, published 2004), spreadsheet formulas, and the redstone circuits of the game *Minecraft*. Universality turns out to be cheap: it emerges from very simple rules.

## Key arguments and consequences

- **Undecidability spreads.** Once the halting problem was known to be unsolvable, others followed by **reduction**: show that solving problem B would let you solve the halting problem, and B must be undecidable too. **Rice's theorem** (Henry Gordon Rice, 1953) states that every non-trivial question about what a program does (as opposed to how it is written) is undecidable. This is why no perfect virus checker or bug detector can exist.
- **Hilbert's tenth problem** — whether there is an algorithm to decide if a polynomial equation with integer coefficients has integer solutions — was shown undecidable in 1970 by **Yuri Matiyasevich**, building on work by Julia Robinson, Martin Davis and Hilary Putnam.
- **Uncomputable numbers.** There are only countably many Turing machines but uncountably many real numbers, so almost all real numbers are uncomputable — no program can print their digits.
- **The busy beaver.** Tibor Radó (1962) defined a function that grows faster than any computable function: the maximum number of steps a halting machine with *n* states can take. In 2024 an online collaboration (the bbchallenge project) proved the fifth busy beaver value, using formally verified proofs.

## Turing's life and wider work

Turing's later career was extraordinary. At **Bletchley Park** during the Second World War, he led the team in Hut 8 attacking the German naval **Enigma** cipher and designed the electromechanical **Bombe**, building on earlier Polish work by **Marian Rejewski**, Jerzy Różycki and Henryk Zygalski. After the war he designed the **Automatic Computing Engine (ACE)** at the National Physical Laboratory (1945–46), worked on the Manchester computers, wrote the founding paper of artificial intelligence, "Computing Machinery and Intelligence" (1950, introducing the **imitation game**, see [[turing-test]]), and pioneered mathematical biology with a 1952 paper on **morphogenesis**, explaining how patterns like spots and stripes could arise from reacting and diffusing chemicals. In 1952 he was prosecuted for homosexual acts, then a crime in Britain, and accepted chemical castration in place of prison. He died of cyanide poisoning in 1954; the inquest ruled suicide, though some biographers have questioned the verdict. The British government apologised in 2009, he received a posthumous royal pardon in 2013, and he has appeared on the Bank of England's £50 note since 2021.

## Key terms

- ***Entscheidungsproblem*** — Hilbert's challenge to find a mechanical test for provability in logic.
- **Turing machine** — the abstract tape-and-head model of computation.
- **Universal machine** — a machine that can simulate any other, given its description.
- **Decidable / undecidable** — whether an algorithm exists that always answers a yes/no question correctly.
- **Halting problem** — deciding whether a given program will eventually stop.
- **Reduction** — transforming one problem into another to transfer hardness or solvability.
- **Lambda calculus** — Church's notation for functions, the basis of functional programming.
- **Turing complete** — able to perform any computation a Turing machine can.
- **Oracle** — an imaginary black box that answers an undecidable question, used to study degrees of unsolvability.

## Criticisms and debates

Some philosophers, notably **J. R. Lucas** (1961) and **Roger Penrose** (*The Emperor's New Mind*, 1989), have argued that Gödel's and Turing's results show human minds are not Turing machines, because mathematicians can "see" the truth of statements no formal system can prove. Most logicians and computer scientists reject the argument, replying that humans have no guarantee of their own consistency either. Another debate concerns **hypercomputation** — whether physical processes, perhaps involving relativity or quantum gravity, could compute the uncomputable. No accepted proposal exists.

## Legacy and why it matters now

Turing's 1936 paper is the foundation stone of computer science: it defined the subject before its machines existed. Every time a phone runs a new app, it is behaving as a universal machine. And the undecidability results set hard limits for software engineering, security and AI: no system, however intelligent, can decide every question about programs. The highest honour in computing, the **ACM Turing Award**, has borne his name since 1966.

## Threads

- [[artificial-intelligence]] — Turing asked 'Can machines think?' and proposed the Turing test in 1950.
- [[set-theory]] — Turing borrowed Cantor's diagonal argument about infinite sets to prove the halting problem undecidable.
- [[computing-machines]] — The universal Turing machine is the theoretical ancestor of the stored-program computer.
- [[philosophy-of-science]] — The Church–Turing thesis raises the question of whether a conceptual analysis can be a scientific claim.
- [[feedback-loops]] — Turing's 1952 work on morphogenesis showed how simple feedback between chemicals generates biological patterns.
- [[biology]] — Turing's reaction–diffusion theory of pattern formation is now widely used to explain animal coat markings, fish stripes and the spacing of digits.
