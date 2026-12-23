---
title: Beams and bending
summary: How a beam carries load across a span by squeezing one face and stretching the other, and why I-beams are shaped the way they are.
order: 2
---

A **beam** carries loads sideways to its length and transfers them to supports. Floors, bridge decks, aircraft wings and shelves are all beams. Under load, a beam bends: in a simply supported beam the top fibres are compressed, the bottom fibres stretched, and somewhere in between lies the **neutral axis**, where there is no longitudinal stress at all.

## The theory

**Galileo** in 1638 analysed a cantilever but assumed the whole section was in tension, pivoting about its bottom edge. The correct picture emerged slowly through **Mariotte**, **Jacob Bernoulli**, **Euler** and finally **Navier** (1826), giving what is now called **Euler–Bernoulli beam theory**. Its key assumption is that plane cross-sections stay plane as the beam bends. From this follows the **flexure formula**: bending stress equals bending moment times distance from the neutral axis, divided by the **second moment of area** (σ = My/I).

The second moment of area grows with the cube of a section's depth. That is why a plank laid on edge is many times stiffer than the same plank laid flat, and why efficient beams put as much material as possible far from the neutral axis. The **I-beam** (or universal beam) does exactly this: wide **flanges** at top and bottom carry the bending stresses, while a thin **web** holds them apart and carries **shear**. Rolled wrought-iron I-sections appeared in the mid-nineteenth century and steel versions became standard building components.

## Bending moment and deflection

Engineers draw **shear-force** and **bending-moment diagrams** to see how internal forces vary along a beam. For a simply supported beam with a uniform load, the moment peaks at mid-span at *wL²/8* — one of the most-used results in engineering. Deflection depends on stiffness (Young's modulus times second moment of area) and rises with the fourth power of span for a uniform load, so doubling a span makes a beam sag sixteen times more.

## Where it shows up

Beyond buildings, the same theory designs aircraft spars, ship hulls (treated as giant beams riding waves), cranes and microscopic cantilevers in atomic-force microscopes and phone accelerometers. For deep or short beams, **Timoshenko beam theory** (Stephen Timoshenko, 1920s) adds the effect of shear deformation.

## Threads

- [[scientific-revolution]] — Galileo's flawed but pioneering cantilever analysis began the science of beams.
- [[calculus]] — Beam deflection is found by integrating the bending moment twice — a classic application of calculus.
- [[stress-and-strain]] — The flexure formula relies on stress being proportional to strain in the elastic range.
