---
title: Bugs, failures and software reliability
summary: Why software goes wrong — from the moth in the relay to Therac-25, Ariane 5 and Y2K — and how engineers try to prevent it.
order: 4
---

A **bug** is an error in a program that makes it behave incorrectly. Because software is made of millions of exact instructions, each potentially interacting with every other, bugs are inevitable. **Software reliability** — the effort to prevent, find and limit them — is one of the central problems of computing, and, as the halting problem shows, it can never be solved completely.

## The first "bug"

Engineers had spoken of "bugs" in machinery since at least Thomas Edison in the 1870s. On 9 September 1947, operators of the **Harvard Mark II** found a moth trapped in a relay and taped it into the logbook with the note "First actual case of bug being found." Grace Hopper loved telling the story, which helped popularise "**debugging**", though she did not find the moth herself. The logbook is now held by the Smithsonian.

## Famous failures

- **Therac-25 (1985–87)** — a radiation-therapy machine whose software contained a **race condition**: if operators typed quickly, it could deliver massive overdoses. At least six patients were seriously harmed and several died. Earlier hardware interlocks had been removed. Nancy Leveson and Clark Turner's 1993 investigation became a classic of software safety.
- **Ariane 5 Flight 501 (4 June 1996)** — the European rocket self-destructed 37 seconds after launch when guidance software reused from Ariane 4 tried to convert a 64-bit floating-point number into a 16-bit integer; the value was too large, causing an **overflow** that shut down both inertial reference systems.
- **The Y2K problem** — programs storing years as two digits might read 2000 as 1900. Few failures occurred on 1 January 2000, and experts still debate how much costly remediation prevented.
- **The UK Post Office Horizon scandal** — faults in the Horizon accounting system, introduced from 1999, produced false shortfalls for which hundreds of sub-postmasters were prosecuted. A 2019 High Court judgment found the system had bugs, errors and defects, and convictions were later overturned — one of the largest miscarriages of justice in British history.

## How engineers fight bugs

- **Testing** — unit tests, integration tests, and **fuzzing**, which bombards programs with random inputs.
- **Code review** — other programmers read changes before they are accepted.
- **Type systems** and **static analysis** — catch classes of error before code runs.
- **Formal verification** — proving mathematically that code meets its specification, as with the **seL4** microkernel (completed at NICTA in Sydney in 2009).
- **Defensive design** — redundancy, fail-safes and independent hardware checks.

Dijkstra observed in 1970 that testing can show the presence of bugs but never their absence.

## Threads

- [[evidence-based-medicine]] — Like evidence-based medicine, safety-critical software relies on systematic testing and investigation of failures rather than confidence.
- [[philosophy-of-science]] — Dijkstra's point that tests reveal bugs but cannot prove their absence echoes Popper's asymmetry between falsification and verification.
