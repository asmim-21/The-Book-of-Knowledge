---
title: Symbolic AI and expert systems
summary: Intelligence as rules and logic — from the Logic Theorist and the physical symbol system to MYCIN, Cyc and the frame problem.
order: 1
---

**Symbolic AI** is the approach that dominated artificial intelligence from the 1950s to the late 1980s. It treats intelligence as the manipulation of **symbols** — words, logical propositions, structured descriptions — according to explicit **rules**. Knowledge is written down by people; reasoning is **search** and **logical inference** over it.

## The core idea

**Allen Newell** and **Herbert Simon** of Carnegie Mellon stated the creed in their 1975 Turing Award lecture (published 1976) as the **physical symbol system hypothesis**: a physical symbol system has the necessary and sufficient means for general intelligent action. Human minds and computers, on this view, are both symbol processors. Their **Logic Theorist** (1956) proved 38 of the first 52 theorems of chapter 2 of Russell and Whitehead's *Principia Mathematica*, and their **General Problem Solver** (1957) used **means–ends analysis**, repeatedly reducing the difference between the current state and the goal. **John McCarthy** created the language **Lisp** (1958) for symbolic computation and proposed representing commonsense knowledge in formal logic. In France, **Alain Colmerauer** and Philippe Roussel created **Prolog** (1972), a language in which programs are logical statements.

## Expert systems

In the 1970s and 80s, symbolic AI became a business. An **expert system** captured a specialist's knowledge as hundreds or thousands of **if–then rules** and used an **inference engine** to apply them.

- **DENDRAL** (Stanford, from 1965; Edward Feigenbaum, Joshua Lederberg, Bruce Buchanan) inferred molecular structures from mass-spectrometry data.
- **MYCIN** (Stanford, 1970s; Edward Shortliffe) diagnosed bacterial blood infections and recommended antibiotics, using about 600 rules and **certainty factors**. It performed well in evaluations but was never used clinically.
- **XCON** (R1), built for Digital Equipment Corporation from 1980, configured computer orders and was reported to save the company millions of dollars a year.

## Problems

Symbolic systems were **brittle**: outside their narrow domain they failed absurdly. Extracting experts' tacit knowledge — the **knowledge acquisition bottleneck** — was slow and expensive. McCarthy and Patrick Hayes identified the **frame problem** (1969): how can a system know which facts do *not* change when an action occurs, without listing them all? The **symbol grounding problem** (Stevan Harnad, 1990) asked how symbols get their meaning if they only refer to other symbols.

## Where it shows up today

Symbolic methods never vanished: they run in tax software, airline scheduling, chip verification, **knowledge graphs** behind search engines, and automated theorem provers. Many researchers now pursue **neurosymbolic AI**, combining neural networks' pattern recognition with symbolic reasoning, and language models are often paired with symbolic tools such as calculators and code interpreters.

## Threads

- [[syllogism]] — Symbolic AI's logical inference is the mechanisation of the formal reasoning Aristotle first codified.
- [[cognitive-psychology]] — Newell and Simon's symbol-processing models of problem-solving were founding work in cognitive psychology.
- [[programming-paradigms]] — Lisp and Prolog, created for symbolic AI, became the archetypes of functional and logic programming.
