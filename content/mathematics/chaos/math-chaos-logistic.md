---
title: The logistic map and period doubling
summary: A one-line population model goes from stability through ever-faster cycles into chaos, at a universal rate.
order: 3
---

The **logistic map** is the simplest equation known to produce chaos. It models a population from one generation to the next: x(next) = r·x·(1 − x), where x is the population as a fraction of its maximum and **r** is the growth rate. The term (1 − x) represents crowding — the more there are, the fewer resources each has. The idea goes back to **Pierre-François Verhulst**'s logistic curve (1838), but its strange behaviour as a discrete map was unknown until the 1970s.

## May's paper

In 1976 the Australian physicist-turned-ecologist **Robert May** published *Simple mathematical models with very complicated dynamics* in *Nature*. He showed what happens as r is turned up:

- For r below 3, the population settles to a single steady value.
- At r = 3 it begins to alternate between two values — a **2-cycle**.
- At about 3.449 it splits into a 4-cycle, then 8, 16, 32… with the doublings coming ever closer together.
- At about 3.5699 the cascade ends and **chaos** begins: the population never repeats.
- Inside the chaos lie **windows** of order, including a 3-cycle near r ≈ 3.83.

May urged that every student should play with this equation, because it shows how simple rules can produce wildly irregular results.

## Period three and Feigenbaum

A year earlier **Tien-Yien Li** and **James Yorke** had proved that if a map of this kind has a cycle of period three, it has cycles of every period and irregular orbits — in their *Period Three Implies Chaos* (1975), which named the field. It turned out to be a special case of a theorem proved by **Oleksandr Sharkovsky** in Kyiv in 1964, little known in the West.

At Los Alamos, **Mitchell Feigenbaum** measured the shrinking gaps between doublings and found their ratio tends to **δ ≈ 4.669**, with a second scaling constant **α ≈ 2.503**. The same numbers appear for any smooth map with a single hump — **universality** — and were confirmed in fluid experiments by **Albert Libchaber** around 1980.

## Threads

- [[evolution]] — Chaotic population dynamics complicate the picture of natural selection acting on stable, predictable populations.
- [[supplydemand]] — Economists have used logistic-type and "cobweb" models to show that simple supply-and-demand feedback can generate erratic price cycles.
- [[math-chaos-fractals]] — The bifurcation diagram of the logistic map is self-similar: small parts reproduce the whole.
