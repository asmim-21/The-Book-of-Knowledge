---
title: FMEA and fault trees
summary: Two systematic ways of imagining failure in advance — working upward from broken parts, or downward from a disaster.
order: 2
---

Safety engineers have two complementary ways of asking "what could go wrong?". One starts with each component and asks what happens if it fails. The other starts with a catastrophe and asks what could cause it. Together they form the backbone of modern **hazard analysis**.

## Failure modes and effects analysis

**FMEA** (failure mode and effects analysis) works **bottom-up**. For every component a team lists its possible **failure modes** (a valve sticks open, sticks shut, leaks), the **effects** of each on the wider system, and the existing controls. It was formalised by the US military in a 1949 procedure (MIL-P-1629), used in the Apollo programme, and spread into the car industry in the 1970s, where Ford and later the Automotive Industry Action Group made it standard practice for suppliers.

A common scoring method rates each failure mode from 1 to 10 for **severity**, **occurrence** and **detection** (how unlikely it is to be caught), then multiplies them into a **risk priority number** to decide what to fix first. Critics note that multiplying ordinal scores is mathematically shaky; recent standards prefer other ranking schemes. A variant, **FMECA**, adds formal criticality analysis.

## Fault tree analysis

**Fault tree analysis (FTA)** works **top-down**. It begins with an undesired **top event** — a missile launching by accident, a reactor losing coolant — and breaks it into the combinations of lower-level events that could cause it, joined by **AND** and **OR** gates. It was developed in 1962 by **H. A. Watson** at Bell Telephone Laboratories under a US Air Force contract to evaluate the launch-control system of the Minuteman intercontinental missile, and was soon taken up by Boeing and the nuclear industry.

Because a fault tree is a piece of Boolean logic, engineers can calculate its **minimal cut sets** — the smallest groups of failures that together cause the top event. A cut set with a single member is a **single point of failure**. If component failure probabilities are known, the probability of the top event can be estimated; the 1975 nuclear *Reactor Safety Study* combined fault trees with **event trees**, which trace forward from an initiating event.

## Where it shows up

Related methods include **HAZOP** (hazard and operability study), developed at the British chemical company ICI in the 1960s and championed by **Trevor Kletz**. FMEA, FTA and HAZOP are now required or expected in aerospace, medical devices, automotive functional safety (ISO 26262) and process industries.

## Threads

- [[symbolic-logic]] — Fault trees are Boolean logic put to work: AND and OR gates turn failure scenarios into calculable expressions.
- [[probability]] — Combining the chances of individual failures into the chance of a top event is a direct application of probability rules.
- [[metal-fatigue]] — Fatigue cracking is one of the classic mechanical failure modes an FMEA of a structure must list and control.
- [[systems-engineering]] — Systems engineering builds hazard analyses like FMEA and FTA into each stage of its development process.
