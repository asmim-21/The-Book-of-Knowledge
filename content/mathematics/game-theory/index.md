---
title: Game theory
summary: The mathematics of strategy — how rational players choose when outcomes depend on others (von Neumann, Nash).
order: 8
---

**Game theory** is the mathematical study of **strategic interaction**: situations in which what is best for you depends on what others do, and what is best for them depends on you. A "game" here means any such situation — a chess match, a price war between two airlines, an arms race, a wage negotiation, birds competing over territory, or bidders in an auction. Game theory asks what rational players will do, what outcomes are stable, and how the rules of a game can be designed to produce good results.

## Who and when

Strategic thinking is ancient. The Indian treatise *Arthaśāstra*, traditionally attributed to **Kauṭilya** (also called Chāṇakya), adviser to the Maurya emperor Chandragupta around the 4th century BCE, set out the **maṇḍala** theory of foreign policy: a ruler's neighbour is a natural enemy, and the neighbour's neighbour a natural ally. Sunzi's *Art of War* in China likewise stressed anticipating the enemy's reasoning. A remarkable mathematical precedent lies in the **Babylonian Talmud** (tractate *Ketubot* 93a), which prescribes puzzling ways to divide a dead man's estate among three creditors; in 1985 **Robert Aumann** and **Michael Maschler** showed that the Talmud's figures match a solution concept from modern cooperative game theory, the **nucleolus**.

Formal precursors appeared in Europe: **Antoine Augustin Cournot** analysed competing producers in 1838 with what is now recognised as an equilibrium; **Ernst Zermelo** proved in 1913 that in chess either one side can force a win or both can force a draw; and **Émile Borel** wrote on mixed strategies in the early 1920s.

The field proper was founded by the Hungarian-American polymath **John von Neumann**, whose 1928 paper *Zur Theorie der Gesellschaftsspiele* ("On the theory of parlour games") proved the **minimax theorem** ([[minimax]]). With the economist **Oskar Morgenstern** he wrote *Theory of Games and Economic Behavior* (Princeton, 1944), which presented games as the true foundation of economics. In 1950 the Princeton graduate student **John Forbes Nash Jr.** generalised the theory to any number of players with his **Nash equilibrium** ([[nash-equilibrium]]), and in the same year researchers at the **RAND Corporation** devised the experiment that became the **prisoner's dilemma** ([[prisoners-dilemma]]).

## The core idea

A game is described by:

- **players** — the decision-makers;
- **strategies** — the complete plans of action each can choose;
- **payoffs** — what each player gets (money, survival, utility) for every combination of strategies; and
- **information** — what each player knows when choosing.

Players are usually assumed to be **rational**: they choose to maximise their own expected payoff, and know that others do the same. The central question is which combinations of strategies are **stable**. A **Nash equilibrium** is a set of strategies, one per player, such that no player can do better by changing only their own strategy. Equilibria need not be good for anyone: the prisoner's dilemma's equilibrium leaves both players worse off than cooperation would.

## How it works

Games come in several forms:

- **Normal (strategic) form** — a payoff table, used for simultaneous moves such as rock–paper–scissors.
- **Extensive form** — a game tree for sequential moves, solved by **backward induction**: work out the last move first. **Reinhard Selten** (1965) refined Nash's idea into **subgame-perfect equilibrium**, which rules out threats a player would never actually carry out.
- **Zero-sum vs non-zero-sum** — in zero-sum games one player's gain is the other's loss; most real interactions also contain room for mutual gain.
- **Cooperative vs non-cooperative** — cooperative game theory asks how coalitions share the value they create, using tools such as the **Shapley value** (Lloyd Shapley, 1953); non-cooperative theory models individual moves.
- **Incomplete information** — **John Harsanyi** (1967–68) showed how to analyse players who are uncertain about each other's types by introducing "nature" as a player that deals out private information, founding **Bayesian games**.
- **Repeated games** — when a game is played many times, the shadow of the future can sustain cooperation; the **folk theorem** says that with patient players a huge range of outcomes can be equilibria.

## Key arguments and examples

- **Nuclear deterrence.** At RAND and elsewhere, strategists such as **Thomas Schelling** in *The Strategy of Conflict* (1960) used games to analyse credible threats, commitment and brinkmanship. Schelling's **focal points** explain how people coordinate without communicating — meeting "at noon under the clock" at a big station.
- **Evolution.** **John Maynard Smith** and **George Price** (1973) introduced the **evolutionarily stable strategy**, applying game theory to animal conflict in the **hawk–dove game**. Here no rationality is needed: natural selection does the choosing.
- **Cooperation.** **Robert Axelrod**'s computer tournaments around 1980 showed the simple **tit-for-tat** rule thriving in repeated prisoner's dilemmas ([[axelrod-tournaments]]).
- **Designing markets.** **Mechanism design** reverses the question: choose the rules so that self-interested players produce a desired outcome. It underlies modern auctions and the matching of students to schools and doctors to hospitals ([[mechanism-design]]).
- **Poker and AI.** Programs such as Carnegie Mellon's **Libratus** (2017) beat leading professionals at heads-up no-limit Texas hold'em by computing approximate equilibrium strategies.

## Key terms

- **Dominant strategy** — best for a player whatever others do.
- **Mixed strategy** — choosing among actions at random with set probabilities.
- **Nash equilibrium** — no player gains by changing strategy alone.
- **Pareto efficient** — no one can be made better off without making someone worse off.
- **Backward induction** — solving a sequential game from the end.
- **Common knowledge** — everyone knows, knows that everyone knows, and so on without end (formalised by Aumann, 1976).
- **Coordination game** — players gain by choosing the same action, such as driving on the same side of the road.

## Criticisms and debates

The biggest objection is that real people are not the cold maximisers the theory assumes. In the **ultimatum game**, where one player proposes how to split a sum and the other can accept or reject (leaving both with nothing), rational theory predicts tiny offers accepted; experiments since Werner Güth's 1982 study show people routinely reject unfair splits, and cultural variation is large. **Behavioural game theory** builds in fairness, limited reasoning (Herbert Simon's **bounded rationality**) and learning. Others note that many games have several equilibria, and the theory alone often cannot say which will occur. Critics on the left and right have also worried that treating politics and life as games encourages cynicism; defenders reply that understanding incentives is how to design institutions that make cooperation pay.

## Legacy and why it matters now

Game theory has produced a remarkable run of Nobel prizes in economics: Nash, Harsanyi and Selten (1994); William Vickrey (1996); Aumann and Schelling (2005); Leonid Hurwicz, Eric Maskin and Roger Myerson (2007); Alvin Roth and Lloyd Shapley (2012); and Paul Milgrom and Robert Wilson (2020) for auction design. It is now standard in economics, political science, evolutionary biology, computer science and law, and it guides real policy — from the auction of radio spectrum to the design of kidney exchanges and climate treaties. Its lasting lesson is that outcomes depend not only on what individuals want but on the structure of the game they are in — and that structures can be changed.

## Threads

- [[political-realism]] — Cold War nuclear deterrence strategy was built on game theory.
- [[evolution]] — 'Evolutionarily stable strategies' (Maynard Smith) apply game theory to animal behaviour.
- [[tragedy-of-the-commons]] — The tragedy of the commons is a many-player prisoner's dilemma.
- [[justice-as-fairness]] — The veil of ignorance is a choice under uncertainty — Rawls argued people would protect the worst-off position.
- [[classical-economics]] — Game theory shows when Adam Smith's self-interest serves the common good and when, as in the prisoner's dilemma, it fails.
- [[behavioural-economics]] — Ultimatum and trust-game experiments show people value fairness in ways classical game theory does not predict.
- [[democracy]] — Theorems of strategic voting (Gibbard and Satterthwaite, 1970s) show almost every voting system can reward voting insincerely.
- [[artificial-intelligence]] — Multi-agent AI and poker programs such as Libratus compute game-theoretic equilibria.
- [[chaos-theory]] — Learning dynamics in some simple games, such as rock–paper–scissors variants, can cycle or become chaotic rather than settle at equilibrium.
