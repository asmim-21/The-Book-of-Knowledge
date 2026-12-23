---
title: Maxwell's demon
summary: A thought experiment about a tiny sorter that seems to beat the second law — and the discovery that information has a physical cost.
order: 3
---

**Maxwell's demon** is a thought experiment devised by **James Clerk Maxwell** in a letter to Peter Guthrie Tait in 1867 and published in his *Theory of Heat* (1871). It asks whether the second law of thermodynamics could be broken by intelligence alone.

## The puzzle

Take a box of gas at uniform temperature, divided by a wall with a tiny door. A being able to see individual molecules opens the door only to let fast molecules pass from left to right and slow ones from right to left. Without doing any work, it seems, the demon makes one side hot and the other cold — lowering entropy and creating a temperature difference that could run an engine. Maxwell's point was that the second law is statistical: it holds because we cannot handle molecules individually. **William Thomson** (Kelvin) named the creature a "demon" in 1874, meaning a helpful spirit rather than an evil one.

## The resolution

For a century physicists argued about where the catch lay.

- **Leó Szilárd** (1929) analysed a one-molecule engine and argued that acquiring information by measurement must produce at least k ln 2 of entropy per bit.
- **Léon Brillouin** and others in the 1950s focused on the cost of seeing molecules with light.
- **Rolf Landauer** at IBM argued in 1961 that the real cost lies in *erasing* information: wiping one bit of memory must release at least kT ln 2 of heat. This is **Landauer's principle**.
- **Charles Bennett**, also at IBM, showed in 1982 that measurement can in principle be done without cost, but the demon's memory eventually fills and must be erased, paying back all the entropy it saved.

So the demon fails because **information is physical**. Experiments since 2012 have measured heat released by erasing single bits that comes close to Landauer's limit.

## Why it matters

The demon linked thermodynamics to computing. Landauer's limit is a theoretical floor on the energy any irreversible computer must use, and it inspired research into **reversible computing**. Biologists see molecular machines in cells — ion pumps, for example — as real-world sorters that pay their entropy bill with chemical energy.

## Threads

- [[channel-capacity]] — Shannon's measures of information became physical quantities once Landauer tied bits to heat.
- [[quantum-computing]] — Quantum computers rely on reversible operations, an idea sharpened by the analysis of Maxwell's demon.
- [[cybernetics]] — Cybernetics treated information and control as physical processes, as the demon puzzle had suggested.
