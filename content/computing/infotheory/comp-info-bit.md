---
title: The bit and entropy
summary: Shannon's measure of information as surprise — why a predictable message carries little and a random one carries most.
order: 1
---

The **bit** is the basic unit of information: the amount learned when one of two equally likely possibilities is revealed. **Entropy** generalises this to any source of messages, measuring its average **uncertainty** or **surprise**. Both were defined by Claude Shannon in 1948, and they turned "information", once a vague everyday word, into a precise, measurable quantity.

## How it works

If an event has probability *p*, Shannon defined its **information content** (or "surprisal") as −log₂ *p* bits. An event that is certain (*p* = 1) carries zero information; an event with probability ½ carries one bit; one with probability ⅛ carries three bits. Rare events are more informative. The **entropy** of a source is the average surprisal over all its possible outputs:

H = − Σ *p*ᵢ log₂ *p*ᵢ

Entropy is highest when every outcome is equally likely and falls as the source becomes more predictable.

## A concrete example

Think of the game **Twenty Questions**. Each well-chosen yes/no question can at best halve the remaining possibilities, gaining one bit. Twenty questions can therefore distinguish about a million (2²⁰) objects. A good player asks questions whose answers are as close to 50:50 as possible, which is exactly the strategy that maximises information gained per question. The same logic explains why the best first guesses in word games such as *Wordle* are the ones that split the remaining candidate words most evenly.

## Who argued about it

The name "entropy" deliberately echoes **Ludwig Boltzmann**'s formula *S* = *k* log *W* in statistical mechanics, which counts the microscopic arrangements compatible with a physical state. Physicist **Edwin Jaynes** argued in 1957 that statistical mechanics could be rebuilt as a form of reasoning under uncertainty using Shannon's entropy — the **maximum entropy principle**. Others insist the two entropies are formally similar but physically distinct. The thermodynamic cost of information was clarified by **Landauer's principle** and by the resolution of **Maxwell's demon**, a thought experiment about a creature that sorts fast and slow molecules: the demon must eventually erase its memory, and erasure generates entropy.

## Where it shows up today

Entropy measures password strength, the unpredictability of random-number generators, the diversity of species in an ecosystem (the **Shannon diversity index**) and the information carried by neurons. In machine learning, **cross-entropy** measures how well a model's predicted probabilities match reality, and is the quantity language models are trained to minimise.

## Threads

- [[atomictheory]] — Boltzmann's statistical entropy, which Shannon's formula mirrors, rested on counting arrangements of atoms.
- [[comp-llm-scaling]] — Language models are trained to minimise cross-entropy, Shannon's measure applied to next-word prediction.
- [[ecology]] — The Shannon diversity index uses entropy to measure how varied an ecosystem's species are.
