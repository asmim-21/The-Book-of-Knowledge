---
title: Trade-offs, optimisation and satisficing
summary: Why engineers can rarely have everything, and the methods they use to choose what to give up.
order: 4
---

Every design decision has a cost somewhere else. A lighter bicycle frame is dearer or weaker; a faster car burns more fuel; a safer plant costs more to build. The old workshop joke — "fast, good, cheap: pick two" — names the **trade-off**, the most constant fact of engineering life.

## Pareto fronts

Engineers make trade-offs precise with **multi-objective optimisation**. Suppose you want an aircraft wing as light and as stiff as possible. Plot every feasible design by weight and stiffness. Some designs are **dominated**: another design is both lighter and stiffer. The rest form the **Pareto front** (after the Italian economist **Vilfredo Pareto**), the set where you cannot improve one objective without worsening the other. Optimisation can find the front; it cannot tell you where on it to stand. That choice depends on values — what weight is worth to this customer — and so is a human decision.

## Decision matrices

In practice teams often use simple tools. The **Pugh matrix**, introduced by the British engineer **Stuart Pugh** of the University of Strathclyde (*Total Design*, 1991), compares each concept with a reference design criterion by criterion, scoring better, same or worse. **Weighted scoring** assigns importance weights to criteria. **Quality Function Deployment**'s house of quality maps customer wants against engineering characteristics, exposing which trade-offs matter most to users. Each method makes judgements visible and arguable rather than hiding them.

## Satisficing

**Herbert Simon** coined **satisficing** — a blend of "satisfy" and "suffice" — in the 1950s for choosing the first option that meets all thresholds rather than searching for the optimum. Real design problems are too large and uncertain to optimise fully, so engineers set requirements as thresholds and stop when they are met. Simon saw this not as laziness but as rational behaviour for agents with limited time and information.

## Hidden trade-offs

Some trade-offs are moral. The Ford Pinto controversy of the 1970s, over fuel-tank placement and cost–benefit reasoning about safety, showed how a trade-off framed as engineering economics can become a question of whose risk is acceptable. Similar debates arise in setting safety factors, emissions limits and the behaviour of automated vehicles.

## Threads

- [[design-process]] — Trade-offs are decided at the evaluation stage of the design process, when concepts are compared and one is chosen.
- [[behavioural-economics]] — Simon's satisficing and bounded rationality are founding ideas of behavioural economics.
- [[utilitarianism]] — Cost–benefit trade-offs over safety apply a utilitarian calculus, and inherit its objections.
- [[game-theory]] — Pareto optimality is shared by engineering optimisation and game-theoretic economics.
