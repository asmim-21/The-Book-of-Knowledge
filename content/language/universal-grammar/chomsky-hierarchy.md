---
title: The Chomsky hierarchy
summary: Four nested classes of formal grammar, from simple regular patterns to the full power of a Turing machine.
order: 2
---

In a 1956 paper, "Three models for the description of language", and in work over the next few years, Chomsky classified **formal grammars** — precise systems of rewriting rules that generate strings of symbols — into a hierarchy of increasing power. Each class corresponds to a type of abstract machine that can recognise it. Though designed to ask how powerful a grammar human language needs, the hierarchy became a cornerstone of theoretical computer science.

## The four levels

- **Type 3: regular grammars** — recognised by **finite-state automata**, machines with a fixed number of states and no memory beyond them. They can describe simple patterns (any number of *a*s followed by any number of *b*s), and today underlie **regular expressions**.
- **Type 2: context-free grammars** — recognised by **pushdown automata**, which add a stack of memory. They can handle nesting and matching, such as *aⁿbⁿ* (equal numbers of *a*s and *b*s) or properly balanced brackets. Most programming-language syntax is defined this way.
- **Type 1: context-sensitive grammars** — recognised by **linear-bounded automata**; rules can depend on surrounding symbols.
- **Type 0: unrestricted grammars** — equivalent to **Turing machines**, generating every recursively enumerable language.

Each class strictly contains the one below it.

## The linguistic argument

In *Syntactic Structures* (1957) Chomsky argued that English cannot be described by a finite-state grammar, because of nested dependencies such as *if… then* within *either… or*. Phrase-structure grammar was needed, and he added transformations on top. Later work showed that a few languages go slightly beyond context-free: Stuart Shieber (1985) demonstrated **cross-serial dependencies** in Swiss German. Linguists now often describe human languages as **mildly context-sensitive**, a class formalised by Aravind Joshi.

## Where it shows up today

John Backus and Peter Naur's notation for the syntax of ALGOL 60 — **Backus–Naur Form** — is a way of writing context-free grammars; it was later noted that Pāṇini had used comparable rule notation for Sanskrit. Compilers parse code using context-free grammars, and every search-and-replace with a regular expression uses Type 3 machinery. Researchers also test neural networks and animals (such as songbirds) on which levels of patterns they can learn.

## Threads

- [[algorithms]] — Parsing algorithms for each grammar class are a staple of computer science.
- [[symbolic-logic]] — Formal grammars descend from the logicians' project of describing reasoning as symbol manipulation.
- [[panini-astadhyayi]] — Pāṇini's rule system has been compared to Backus–Naur Form.
