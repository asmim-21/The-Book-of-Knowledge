---
title: Lorenz and the butterfly effect
summary: A rounded-off number in a weather simulation revealed sensitive dependence on initial conditions and the strange attractor.
order: 2
---

**Edward Norton Lorenz** (1917–2008) was a meteorologist at the Massachusetts Institute of Technology. In 1961 he was running a simplified model of the atmosphere on a **Royal McBee LGP-30**, an early desk-sized computer. Wanting to re-examine one run, he restarted it midway, typing in numbers from a printout. The printout showed three decimal places (0.506) where the computer had stored six (0.506127). He went for a coffee; when he returned, the new run had diverged completely from the old one. A difference of about one part in ten thousand had grown until the two "weathers" were unrelated.

## The Lorenz equations

Lorenz distilled the effect into a model of **convection** — warm fluid rising, cool fluid sinking — with just three variables, published in 1963 as *Deterministic Nonperiodic Flow* in the *Journal of the Atmospheric Sciences*. The three linked differential equations contain three parameters, usually set to σ = 10, ρ = 28 and β = 8/3. With these values the solution never settles and never repeats, yet it stays within a bounded region.

Plotted in three dimensions, the solution traces the **Lorenz attractor**: two looping lobes, like a mask or a butterfly's wings, around which the trajectory circles a few times on one side, then unpredictably flips to the other. The attractor has a **fractal** structure — its dimension is about 2.06 — and was later called a **strange attractor**.

## The butterfly

In a 1972 talk to the American Association for the Advancement of Science, Lorenz asked whether the flap of a butterfly's wings in Brazil could set off a tornado in Texas. (The title was suggested by the session's convener, Philip Merilees.) His point was not that butterflies cause storms, but that the atmosphere amplifies tiny uncertainties so that detailed forecasts beyond about two weeks are impossible.

## Where it shows up

Modern **ensemble forecasting** runs weather models dozens of times from slightly perturbed starts. The "butterfly effect" has become a cultural metaphor in films and fiction for small choices with vast consequences.

## Threads

- [[infotheory]] — A chaotic system steadily destroys information about its initial state; its rate of information loss is measured by an entropy closely related to Shannon's.
- [[computing]] — Chaos was discovered on an early computer and could hardly have been found without one; numerical simulation became a new way of doing mathematics.
- [[math-chaos-fractals]] — The Lorenz attractor was one of the first natural objects shown to have fractal dimension.
