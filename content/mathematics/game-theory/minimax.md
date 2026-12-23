---
title: Minimax and zero-sum games
summary: Von Neumann's 1928 theorem — in two-player zero-sum games, each side has a safest strategy and the game has a definite value.
order: 1
---

In a **zero-sum game** one player's gain is exactly the other's loss, as in chess or a penalty kick. **John von Neumann**'s **minimax theorem**, published in 1928 in *Mathematische Annalen* as *Zur Theorie der Gesellschaftsspiele*, showed that every finite two-player zero-sum game has a rational solution.

## What it says

Each player can choose a strategy that minimises their maximum possible loss — the **minimax** strategy. The theorem states that, when players may use **mixed strategies** (randomising among moves with chosen probabilities), the best guaranteed outcome for the first player equals the worst guaranteed outcome the second can impose. This common figure is the **value** of the game. Neither side can do better against a competent opponent, so the solution is stable.

## A concrete example

In a football penalty, the kicker chooses left or right and the goalkeeper dives left or right. If either side always picks the same direction, the other exploits it. The minimax solution is to randomise in proportions that make the opponent indifferent. Studies of professional penalties, notably by the economist Ignacio Palacios-Huerta (2003), found players' choices close to these predicted mixtures. Rock–paper–scissors has the obvious solution: one-third each.

## How it was built

Later proofs use **linear programming**: in 1947 George Dantzig and von Neumann recognised that zero-sum games and linear programmes are equivalent (**duality**). Earlier, **Émile Borel** had studied mixed strategies but doubted the general theorem, and in 1713 the Englishman **James Waldegrave** had found a randomised minimax solution to a two-player card game called *le Her*, described in correspondence of Pierre Rémond de Montmort.

Von Neumann and **Oskar Morgenstern**'s *Theory of Games and Economic Behavior* (1944) built on the theorem and also introduced the modern axioms of **expected utility**, which let payoffs be measured even when outcomes are uncertain.

## Where it shows up

Minimax is the core of game-playing computer programs. Chess engines search a tree of moves, assuming the opponent always replies with the move worst for them, with **alpha–beta pruning** to skip hopeless branches; IBM's **Deep Blue** used such search to defeat Garry Kasparov in 1997.
## Threads

- [[artificial-intelligence]] — Minimax search with alpha–beta pruning powered classic chess programs, including Deep Blue.
- [[algorithms]] — The equivalence of zero-sum games and linear programming made game solutions computable at scale.
- [[nash-equilibrium]] — Nash extended the idea of a stable solution from two-player zero-sum games to any number of players.
