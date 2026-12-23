---
title: The fundamental theorem of calculus
summary: The discovery that finding slopes and finding areas are inverse operations — the hinge on which calculus turns.
order: 4
---

The **fundamental theorem of calculus** links the two halves of the subject. It says that **differentiation** (finding rates of change) and **integration** (finding accumulated totals) undo each other.

## What it says

The theorem has two parts.

1. **Accumulation has the original as its rate.** If you define a function A(x) as the area under a curve f from a fixed start point up to x, then the rate at which A grows is exactly f(x). Each extra sliver of width dx adds about f(x)·dx of area.
2. **Areas from antiderivatives.** To find the area under f between a and b, find any function F whose derivative is f (an **antiderivative**) and compute F(b) − F(a).

## A concrete example

A car's speedometer reads v(t) at each moment. The total distance travelled between 1 pm and 3 pm is the area under the speed–time graph — an integral. But distance is also the thing whose rate of change *is* speed. So if you know a position function whose derivative is v(t), you simply subtract its value at 1 pm from its value at 3 pm. For a car accelerating steadily from rest at 2 metres per second each second, speed is 2t, an antiderivative is t², and in the first 10 seconds it covers 10² − 0² = 100 metres.

## Who found it

**Isaac Barrow**, the first Lucasian Professor of Mathematics at Cambridge, published a geometric version in his *Lectiones Geometricae* (1670), framed in terms of tangents and areas. Whether Barrow fully grasped its significance is debated; it was his student **Newton** and, independently, **Leibniz** who recognised it as a general algorithm and made it the centre of calculus. Rigorous proofs had to wait for Cauchy and, for the integral itself, **Bernhard Riemann** (1854).

## Where it reaches

The theorem generalises to higher dimensions as the theorems of **Green**, **Gauss** (the divergence theorem) and **Stokes**, which say that what happens inside a region is determined by what crosses its boundary. Physicists use them constantly — Maxwell's equations can be written either in differential or integral form, and these theorems are the bridge between the two.

## Threads

- [[electromagnetism]] — Gauss's and Stokes' theorems, generalisations of the fundamental theorem, translate Maxwell's equations between their local and global forms.
- [[newtonian-mechanics]] — Newton learned the geometry of tangents and areas from Barrow and turned it into a universal method.
- [[differential-equations]] — Solving a differential equation is, at heart, repeated use of the fundamental theorem to undo derivatives.
