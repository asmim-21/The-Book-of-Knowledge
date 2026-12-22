---
title: Fairness definitions and the impossibility theorem
summary: Why an algorithm cannot satisfy every reasonable definition of fairness at once — and what that means for justice.
order: 2
---

When people say an algorithm should be **fair**, they can mean several different things. Computer scientists have formalised more than twenty mathematical definitions of fairness, and a key discovery of the late 2010s is that the most intuitive ones are **mutually incompatible**: except in unusual circumstances, no system can satisfy them all at once.

## The main definitions

Imagine a model that predicts whether loan applicants will repay, applied to two groups.

- **Fairness through unawareness** — simply don't use the protected attribute (such as race). This fails because other variables, such as postcode, act as **proxies**.
- **Demographic parity** (statistical parity) — each group receives positive decisions at the same rate.
- **Equalised odds** (Moritz Hardt, Eric Price and Nathan Srebro, 2016) — the **false positive rate** and **false negative rate** are equal across groups; **equal opportunity** requires only equal true-positive rates.
- **Calibration** (predictive parity) — among people given the same risk score, the actual outcome rate is the same regardless of group. A score of "70 per cent" should mean 70 per cent for everyone.
- **Individual fairness** (Cynthia Dwork and colleagues, 2012) — similar individuals should be treated similarly.

## The impossibility results

The COMPAS dispute crystallised the problem. ProPublica showed unequal **false positive rates**; Northpointe showed equal **calibration**. In 2016–17, **Jon Kleinberg**, **Sendhil Mullainathan** and **Manish Raghavan**, and independently **Alexandra Chouldechova**, proved that when two groups have different **base rates** (different actual rates of the outcome), a classifier cannot be both calibrated and have equal false positive and false negative rates across groups, unless it predicts perfectly. Both sides in the COMPAS debate were right about their numbers; they were using different, incompatible definitions.

## A concrete example

If one group's measured reoffending rate is 50 per cent and another's is 30 per cent — perhaps because of differences in policing — a calibrated score will necessarily flag more innocent members of the first group. Equalising errors requires giving the same score different meanings for different groups.

## Debates

The impossibility results turned a technical question into a moral and political one: which kind of fairness matters in which context? Philosophers connect the definitions to theories of **equality of opportunity** and distributive justice, including John Rawls's. Others argue that unequal base rates are themselves the product of injustice, so the deeper task is to change the world the data describes. The legal concepts of **disparate treatment** and **disparate impact** in US anti-discrimination law, and **indirect discrimination** in European and Australian law, map imperfectly onto these definitions.

## Threads

- [[liberalism]] — Competing fairness metrics mirror liberal debates about formal equality versus equality of outcome.
- [[probability]] — The impossibility theorem is a consequence of conditional probability when groups have different base rates.
