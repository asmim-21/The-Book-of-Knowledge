---
title: Noise, channel capacity and error correction
summary: How adding clever redundancy lets messages survive a noisy world, right up to Shannon's limit.
order: 2
---

Every real communication **channel** — a copper wire, a radio link, a scratched disc, a strand of DNA being copied — adds **noise** that flips or blurs symbols. Before 1948 engineers assumed that the only way to reduce errors was to send more slowly or more loudly. Shannon's **noisy-channel coding theorem** showed something far more surprising: every channel has a **capacity**, and at any rate below it, errors can be made **arbitrarily rare** by encoding messages cleverly.

## How it works

The trick is **structured redundancy**. The crudest code is repetition: send each bit three times and take a majority vote. This corrects any single flip in a block but triples the length. Better codes add a small number of carefully chosen **check bits** computed from the data.

**Richard Hamming**, frustrated that the Bell Labs relay computers he used at weekends would abandon his jobs whenever they detected an error, invented the **Hamming(7,4) code** (published 1950). It sends four data bits with three parity bits, each checking a different overlapping subset of the data. If one bit is corrupted, the pattern of failed checks spells out, in binary, exactly which bit went wrong, so it can be flipped back.

## A concrete example

A **QR code** can still be read when part of it is torn or covered by a logo, because it uses **Reed–Solomon codes** (Irving Reed and Gustave Solomon, 1960), which treat blocks of data as values of a polynomial; at the highest level a QR code can recover from roughly 30 per cent damage. The same codes protect CDs, DVDs, Blu-ray discs and deep-space links.

## The capacity limit

For a channel with bandwidth *B* and signal-to-noise ratio *S*/*N*, the **Shannon–Hartley theorem** gives the capacity *C* = *B* log₂(1 + *S*/*N*). Above this rate, no code can achieve reliable communication. For decades practical codes fell well short of the limit. **Turbo codes** (1993) and rediscovered **LDPC codes** came within a fraction of a decibel, and **polar codes** (Erdal Arıkan, 2009) were the first codes proven to achieve capacity, for an important class of channels, with efficient encoding and decoding. Wi-Fi, 4G and 5G mobile networks, digital television and satellite links all depend on them.

## Where it shows up today

Error correction is everywhere: in computer memory (ECC RAM), in hard drives and flash storage, in barcodes and in the **quantum error correction** needed to build reliable quantum computers. Biologists also study how cells proofread DNA during copying — nature's own error correction.

## Threads

- [[genetics]] — DNA replication includes proofreading and repair mechanisms that function as biological error correction.
- [[quantum-computing]] — Quantum computers need quantum error correction to protect fragile qubits from noise.
