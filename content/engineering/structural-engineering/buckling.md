---
title: Buckling
summary: Why slender columns and thin plates fail suddenly by bowing sideways, long before the material itself is crushed.
order: 3
---

Squeeze a ruler end to end and it does not crush; it bows sideways and snaps out of line. This is **buckling**, a failure of stability rather than strength. A slender member in compression can carry increasing load perfectly straight until a **critical load** is reached, at which point any tiny imperfection grows rapidly and the member collapses.

## Euler's formula

In 1744 **Leonhard Euler** derived the critical load for an ideal elastic column: it equals π² times Young's modulus times the second moment of area, divided by the square of the **effective length**. The effective length depends on how the ends are held — a column fixed at both ends is far stronger than one free to rotate, and a flagpole fixed only at its base is weakest of all. Because the load falls with the square of length, doubling a column's length cuts its buckling load to a quarter. The ratio of length to the cross-section's radius of gyration, the **slenderness ratio**, tells an engineer whether a column will fail by crushing (stocky) or buckling (slender). Real columns, with imperfections and residual stresses, fail below Euler's ideal, so design codes use empirical **column curves** developed from tests.

## A mathematical event

Mathematically, buckling is an **eigenvalue problem** and a **bifurcation**: at the critical load the straight equilibrium becomes unstable and new bent equilibria appear. Thin curved shells — cans, rocket tanks, domes — are especially sensitive, buckling at loads far below theory because of small imperfections, a problem studied by **Warner Koiter** in his 1945 thesis.

## Failures

The **Quebec Bridge** collapsed during construction in August 1907, killing 75 workers; the inquiry found that latticed compression chords near the south pier had buckled, partly because the span had been lengthened without recalculating the dead weight. Thin plate panels in steel box-girder bridges buckled in the collapses at Milford Haven (Cleddau) in Wales and **West Gate** in Melbourne, both in 1970 — the West Gate collapse killed 35 workers and led to new design rules for box girders.

## Today

Buckling governs the design of steel columns, aircraft skins, submarine hulls, scaffolding and even blood vessels and plant stems. Engineers stiffen thin plates with ribs and use tubes, which resist buckling efficiently in all directions.

## Threads

- [[calculus]] — Euler found the buckling load by solving the differential equation of an elastic curve.
- [[chaos-theory]] — Buckling is a textbook bifurcation, where a smooth change in load suddenly produces a new kind of behaviour.
- [[beams-and-bending]] — A buckled column becomes a bent beam, so buckling theory builds on the mathematics of bending.
