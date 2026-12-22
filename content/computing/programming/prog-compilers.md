---
title: Compilers and Grace Hopper
summary: The programs that translate human-readable code into machine instructions, and the pioneer who insisted they were possible.
order: 2
---

A **compiler** is a program that translates **source code** written in a high-level programming language into **machine code** that a processor can execute directly. Compilers are what make programming languages possible: without them, every programmer would still be writing long strings of binary numbers.

## Grace Hopper

**Grace Murray Hopper** (1906–1992) was a Yale-trained mathematician who joined the US Naval Reserve in 1943 and was assigned to Howard Aiken's **Harvard Mark I** computer. In 1952 she created the **A-0 system**, which assembled programs from a library of subroutines and is often described as the first compiler (though the term then meant something narrower than today). Colleagues told her that computers could only do arithmetic, not understand words; she persisted, developing **FLOW-MATIC** (1955–59), the first language to use English-like commands for business data processing. FLOW-MATIC was a principal influence on **COBOL** (1959) and COBOL still runs a large share of the world's banking and government transactions. Hopper retired from the US Navy as a rear admiral in 1986 and became famous for handing out lengths of wire about 30 centimetres long to show audiences how far electricity travels in a nanosecond.

## How a compiler works

Modern compilers work in a series of **phases**:

1. **Lexical analysis** — break the text into **tokens** (keywords, names, numbers, symbols).
2. **Parsing** — check the tokens against the language's **grammar** and build a **syntax tree** showing the program's structure.
3. **Semantic analysis** — check meanings: are variables declared, do types match?
4. **Intermediate representation** — translate into a simpler, machine-independent form.
5. **Optimisation** — rewrite the code to run faster or use less memory, for example by removing redundant calculations.
6. **Code generation** — produce machine instructions for a particular processor.

The first **optimising compiler**, for FORTRAN (1957), took a team led by **John Backus** about eighteen person-years to write. **Frances Allen** at IBM laid much of the foundation for modern compiler optimisation and in 2006 became the first woman to receive the Turing Award. The "**Dragon Book**", *Compilers: Principles, Techniques, and Tools* (Aho, Sethi and Ullman, 1986), became the standard text; Aho and Ullman received the 2020 Turing Award.

## A famous puzzle

In his 1984 Turing Award lecture, "Reflections on Trusting Trust", **Ken Thompson** showed that a compiler could be secretly modified to insert a backdoor into any program it compiled — including new versions of itself — leaving no trace in any source code. The lesson, that you cannot fully trust code you did not create yourself, remains central to software supply-chain security.

## Threads

- [[comp-algo-complexity]] — Compiler optimisation is constrained by complexity theory, since perfect optimisation is undecidable and many sub-problems are NP-hard.
- [[saussure]] — Compilers separate a program's surface form from its abstract structure, echoing the linguistic distinction between signifier and system.
