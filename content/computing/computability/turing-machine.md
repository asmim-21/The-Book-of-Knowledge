---
title: The Turing machine
summary: An imaginary tape, a read–write head and a table of rules — the simplest possible model of everything a computer can do.
order: 1
---

The **Turing machine** is an abstract model of computation that Alan Turing introduced in 1936. It was never meant to be built; it was a thought experiment designed to capture, as simply as possible, what a human "computer" does when calculating by rule with pencil and paper.

## How it works

Turing imagined a clerk who writes on squared paper, looks at a few squares at a time and has a limited number of "states of mind". Turing reduced this to four components:

- An infinite **tape** divided into cells, each containing one symbol from a finite **alphabet** (for example 0, 1 and blank).
- A **head** that reads the symbol in one cell, can overwrite it, and can move one cell left or right.
- A finite set of **states**, including a start state and one or more halting states.
- A **transition table** of rules of the form: *if in state q reading symbol s, then write s′, move left or right, and go to state q′*.

The machine starts in its start state with the input written on the tape and follows its rules until it reaches a halting state. Whatever is left on the tape is the output.

## A concrete example

A machine that adds one to a binary number can work like this: move to the rightmost digit; if it is 0, change it to 1 and halt; if it is 1, change it to 0 and move left to carry; if you reach a blank, write 1 and halt. Starting with 1011 (eleven), it produces 1100 (twelve). Machines for multiplication, sorting or proving theorems are longer tables, but no new kind of component is ever needed.

## The universal machine

Turing's masterstroke was to show that the rule table of any machine can itself be written as symbols on a tape. A **universal Turing machine** reads such a description and imitates the described machine step by step. This collapses the distinction between hardware and software and anticipates the **stored-program computer** described by John von Neumann in 1945.

## Who argued about it

Variants with several tapes or non-deterministic choices compute exactly the same functions, only at different speeds. Philosophers such as **Hilary Putnam** later borrowed the Turing machine as a model of the mind, founding **machine-state functionalism** (1960s), a view Putnam himself eventually abandoned.

## Where it shows up today

The Turing machine model defines complexity classes such as P and NP.

## Threads

- [[mind-body-problem]] — Putnam's machine functionalism treated mental states as states of a Turing machine.
- [[stored-program-computer]] — The stored-program design turned Turing's universal machine into real hardware.
- [[cognitive-psychology]] — The computational theory of mind in cognitive science treats thinking as rule-governed symbol manipulation of the kind Turing machines perform.
