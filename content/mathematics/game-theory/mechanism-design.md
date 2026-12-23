---
title: Mechanism design, auctions and matching
summary: "Reverse game theory: design the rules so that self-interested players produce the outcome you want."
order: 5
---

Most game theory takes the rules as given and predicts behaviour. **Mechanism design**, sometimes called **reverse game theory**, starts from a goal — an efficient allocation, honest reporting, a fair match — and asks what rules will lead self-interested players to achieve it even though each knows things the designer does not.

## Foundations

**Leonid Hurwicz** began the field in the 1960s and 70s by formalising mechanisms as systems for communicating private information, and introducing **incentive compatibility**: a mechanism is incentive-compatible if telling the truth is in each player's interest. **Roger Myerson** developed the **revelation principle** and the theory of optimal auctions; **Eric Maskin** characterised which social goals can be implemented at all. The three shared the 2007 Nobel memorial prize in economics.

## Auctions

The economist **William Vickrey** showed in 1961 that in a **second-price sealed-bid auction** — the highest bidder wins but pays the second-highest bid — every bidder's best strategy is simply to bid their true value. Overbidding risks paying too much; underbidding risks losing an item you would have bought at the price. Vickrey shared the 1996 prize but died days after it was announced.

From 1994 the United States **Federal Communications Commission** sold radio spectrum by a **simultaneous multiple-round auction** designed by **Paul Milgrom** and **Robert Wilson** with Preston McAfee. Milgrom and Wilson won the 2020 prize.

## Matching

Some markets have no prices, such as school places or kidney donation. In 1962 **David Gale** and **Lloyd Shapley** published the **deferred-acceptance algorithm**: one side proposes, the other tentatively holds its best offer and rejects the rest, and the process repeats until no proposals remain. The result is always **stable** — no pair would both prefer each other to their assigned partners. **Alvin Roth** showed that the US National Resident Matching Program for doctors already worked on similar principles, then redesigned it, New York and Boston school choice, and **kidney exchange** chains. Roth and Shapley shared the 2012 prize.

## Limits

The **Gibbard–Satterthwaite theorem** shows no reasonable voting rule with three or more options is immune to strategic voting, and the **Myerson–Satterthwaite theorem** shows that efficient trade cannot always be guaranteed when buyers and sellers have private values.

## Threads

- [[democracy]] — The Gibbard–Satterthwaite theorem shows every reasonable voting system rewards some tactical voting.
- [[medicine]] — Kidney-exchange chains built on matching theory have enabled transplants that would otherwise not happen.
- [[algorithms]] — The Gale–Shapley deferred-acceptance algorithm is a staple of computer-science courses and real matching systems.
