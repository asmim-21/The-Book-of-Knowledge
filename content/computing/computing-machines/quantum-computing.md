---
title: Quantum computing
summary: Computers built from qubits that exploit superposition and entanglement to solve some problems exponentially faster.
order: 4
---

A **quantum computer** stores and processes information in **qubits** (quantum bits), which obey the laws of quantum mechanics rather than classical physics. For certain problems — factoring large numbers, simulating molecules, some kinds of search — quantum algorithms promise speed-ups no classical computer can match.

## Who and when

In 1981 the physicist **Richard Feynman** argued, in a lecture published in 1982, that simulating quantum systems on classical computers is exponentially hard, so we should build computers out of quantum parts. In 1985 **David Deutsch** at Oxford described a **universal quantum computer**. The field took off in 1994 when **Peter Shor** at Bell Labs found a quantum algorithm that could **factor** large numbers efficiently — threatening the RSA encryption that protects internet traffic. **Lov Grover** (1996) found a quantum search algorithm needing about √*N* steps.

## How it works

- **Superposition** — a qubit can be in a combination of 0 and 1 at once, described by two complex **amplitudes**. *n* qubits are described by 2ⁿ amplitudes.
- **Entanglement** — qubits can be correlated in ways with no classical equivalent, so the state of the whole cannot be described part by part.
- **Interference** — quantum algorithms are choreographed so that the amplitudes of wrong answers cancel out and those of right answers reinforce.
- **Measurement** — reading a qubit collapses it to 0 or 1, with probabilities given by its amplitudes, so a quantum computer is not simply trying all answers at once.

Qubits are built from superconducting circuits (Google, IBM), trapped ions (Quantinuum, IonQ), photons, neutral atoms, or single atoms in silicon. They are fragile: interaction with the environment causes **decoherence**, so practical machines need **quantum error correction**.

## A concrete example

In 2019 Google claimed **quantum supremacy** when its 53-qubit Sycamore processor performed a sampling task in about 200 seconds that it estimated would take a supercomputer 10,000 years; IBM disputed the estimate. In 2024 Google's Willow chip showed error rates falling as more qubits were added for error correction, an important milestone. In Australia, **Michelle Simmons**'s group at UNSW Sydney has pioneered building qubits from single phosphorus atoms placed precisely in silicon.

## Debates and impact

Sceptics such as the mathematician **Gil Kalai** argue that noise may make large-scale quantum computing impossible in principle; most physicists think it is an engineering challenge. Because a large quantum computer could break today's public-key encryption, the US **NIST** published its first **post-quantum cryptography** standards in 2024, based on problems such as lattices that are believed hard even for quantum machines.

## Threads

- [[quantum-mechanics]] — Quantum computers turn superposition and entanglement, once philosophical puzzles, into computational resources.
- [[cryptography]] — Shor's algorithm threatens RSA, driving the move to post-quantum cryptography.
- [[multiverse]] — David Deutsch argues that quantum computation is best explained by the many-worlds interpretation.
