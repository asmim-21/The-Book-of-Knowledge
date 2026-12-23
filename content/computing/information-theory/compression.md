---
title: Compression and Kolmogorov complexity
summary: Squeezing out redundancy — from Huffman codes and ZIP files to the idea that a pattern is anything shorter than itself.
order: 3
---

**Data compression** reduces the number of bits needed to represent information. Shannon's **source coding theorem** sets the limit: on average a message cannot be compressed below its **entropy** without losing information. **Lossless** compression reconstructs the original exactly; **lossy** compression discards details people are unlikely to notice.

## How lossless compression works

- **Huffman coding** — devised by **David Huffman** in 1952 as an MIT student, who solved the problem as a term paper rather than sit the final exam. It builds a binary tree giving frequent symbols short codes and rare symbols long ones, and is provably optimal among codes that assign a whole number of bits to each symbol.
- **Arithmetic coding** — encodes a whole message as a single fraction, getting even closer to the entropy limit.
- **Lempel–Ziv** — the Israeli computer scientists **Abraham Lempel** and **Jacob Ziv** (1977, 1978) replaced repeated strings with references back to earlier occurrences. Their methods underlie **ZIP**, **gzip**, **PNG** and GIF files.

Lossy formats such as **JPEG** (1992) and **MP3** (from the Fraunhofer Institute in Germany, standardised in the early 1990s) use models of human vision and hearing to throw away what we cannot perceive, such as quiet sounds masked by louder ones.

## A concrete example

The string "ABABABABABABABABABAB" can be described as "AB repeated ten times", which is shorter. A string of twenty random letters has no shorter description; to send it you must send it all. Compression is possible exactly when there is **pattern**.

## Kolmogorov complexity

In the 1960s **Ray Solomonoff** (1960–64), **Andrey Kolmogorov** (1965) and the teenage **Gregory Chaitin** independently defined the **algorithmic complexity** of a string as the length of the **shortest program** that outputs it. A string is **random** if no program shorter than the string itself can produce it. This gives a definition of randomness for individual objects, not just probability distributions. Kolmogorov complexity is itself **uncomputable** — a consequence of the halting problem — so it is an ideal rather than a tool. Solomonoff used it to formalise **induction**: prefer the simplest explanation consistent with the data, a mathematical version of **Occam's razor**.

## Where it shows up today

Compression makes streaming video, mobile photos and the web practical. The **Hutter Prize**, launched by Marcus Hutter in 2006, rewards compressing a fixed sample of Wikipedia, on the theory that better compression requires better understanding. Many researchers describe language models as powerful compressors of their training data, and some argue that intelligence itself is a kind of compression.

## Threads

- [[philosophy-of-science]] — Solomonoff's theory formalises Occam's razor, making simplicity a precise criterion for choosing scientific explanations.
- [[neural-networks]] — Neural networks learn compact internal representations of data, a form of learned compression.
- [[psychology]] — Lossy compression formats exploit the limits of human perception, applying research on vision and hearing.
