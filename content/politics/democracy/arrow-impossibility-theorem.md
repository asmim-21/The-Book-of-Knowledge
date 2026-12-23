---
title: "Arrow's impossibility theorem"
summary: "The proof that no ranked voting system can turn individual preferences into a group ranking while meeting a few reasonable fairness conditions."
order: 3
---

**Arrow's impossibility theorem**, proved by the American economist **Kenneth Arrow** in his doctoral thesis *Social Choice and Individual Values* (1951), founded the modern field of **social choice theory** and contributed to his Nobel Prize in economics (1972, shared with John Hicks).

## Condorcet's paradox

The problem was spotted in the eighteenth century. The **Marquis de Condorcet**, in his *Essai* of 1785, showed that majority voting between pairs of options can produce a cycle. Suppose three voters rank three options:

- Voter 1: A over B over C
- Voter 2: B over C over A
- Voter 3: C over A over B

A majority prefers A to B, a majority prefers B to C, and a majority prefers C to A. The group's "will" goes round in a circle, so whoever controls the order of votes controls the result. Condorcet's rival **Jean-Charles de Borda** proposed scoring ranks instead, the **Borda count**, which has weaknesses of its own. The medieval Catalan thinker **Ramon Llull** had already explored pairwise election methods.

## What Arrow proved

Arrow asked whether any rule could turn individual rankings of three or more options into a consistent social ranking while satisfying conditions that seem minimal:

- **Unrestricted domain** — it works for any possible set of individual rankings.
- **Pareto principle** — if everyone prefers X to Y, so does society.
- **Independence of irrelevant alternatives** — society's ranking of X and Y depends only on how individuals rank X and Y.
- **Non-dictatorship** — no single person's preferences always decide.

He proved that no such rule exists. A related result, the **Gibbard–Satterthwaite theorem** (Allan Gibbard 1973, Mark Satterthwaite 1975), shows that every non-dictatorial voting rule choosing among three or more options can sometimes be gamed by **strategic voting**.

## Who argued about it

**William Riker** (*Liberalism against Populism*, 1982) argued that these results make "the will of the people" meaningless, so democracy can only mean the ability to remove rulers. **Gerry Mackie** (*Democracy Defended*, 2003) replied that cycles are rare in practice. **Duncan Black** had shown (1948) that if preferences are **single-peaked**, along one left–right dimension, majority rule is consistent and the **median voter** wins. Systems that use scores or grades rather than rankings fall outside Arrow's framework, though they face other difficulties. **Amartya Sen**'s "liberal paradox" (1970) extended the approach to rights.

## Today

Debates over ranked-choice voting, such as the 2009 mayoral election in Burlington, Vermont, where critics argued that the candidate who would have beaten each rival head-to-head was eliminated, are Arrow's problem in practice.

## Threads

- [[mechanism-design]] — Mechanism design asks how to build rules that work even when, as Gibbard and Satterthwaite showed, people vote strategically.
- [[probability]] — Condorcet's companion result, the jury theorem, applies probability to the reliability of majority decisions.
- [[game-theory]] — Strategic voting turns elections into games in which each voter anticipates others' choices.
- [[tyranny-of-the-majority]] — Voting cycles show that a "majority will" may not even exist, complicating fears of its tyranny.
- [[deliberative-democracy]] — Some deliberative democrats argue that discussion can make preferences more single-peaked and so ease Arrow's problem.
