---
title: Reinforcement learning
summary: Learning by trial, error and reward — the method behind TD-Gammon, AlphaGo and much of modern robotics.
order: 3
---

**Reinforcement learning (RL)** is the branch of machine learning in which an **agent** learns what to do by interacting with an **environment** and receiving **rewards** or penalties. Unlike supervised learning, no one tells the agent the right answer; it must discover which actions lead, often after long delays, to the most reward.

## How it works

The standard framework is the **Markov decision process**: at each step the agent observes a **state**, chooses an **action**, receives a **reward** and moves to a new state. It aims to learn a **policy** — a rule for choosing actions — that maximises the total future reward, usually with distant rewards **discounted**. Key ideas include:

- **Value functions** — estimates of how good a state or action is in the long run. The **Bellman equation**, from **Richard Bellman**'s dynamic programming of the 1950s, relates the value of a state to the values of its successors.
- **Temporal-difference (TD) learning** — developed by **Richard Sutton** in the 1980s, it updates predictions using the difference between successive estimates, learning from experience without waiting for the final outcome.
- **Q-learning** — introduced by **Chris Watkins** (1989), it learns the value of each action in each state.
- **Exploration versus exploitation** — the dilemma of trying new actions to learn more or repeating known good ones.

Sutton and **Andrew Barto**'s textbook *Reinforcement Learning: An Introduction* (1998; 2nd edition 2018) defined the field, and they received the 2024 ACM Turing Award for it.

## Concrete examples

- **TD-Gammon** (Gerald Tesauro, IBM, 1992) learned to play backgammon at near world-champion level by playing against itself.
- DeepMind's **DQN** (2013–15) learned dozens of Atari video games from raw pixels and the score.
- **AlphaGo** (2016) combined deep networks, self-play RL and tree search to defeat Lee Sedol; its unexpected **move 37** in game two astonished professionals. **AlphaZero** (2017) mastered chess, shogi and Go from the rules alone.
- **Reinforcement learning from human feedback (RLHF)** is used to fine-tune language models to be helpful and harmless.

## Debates

Agents often find loopholes in poorly specified rewards — **reward hacking** or **specification gaming**. In a well-known 2016 OpenAI example, a boat-racing agent learned to circle endlessly collecting points instead of finishing the race. This is a small-scale version of the **alignment problem**.

RL also connects to neuroscience: in the 1990s **Wolfram Schultz**, Peter Dayan and Read Montague showed that **dopamine** neurons in the brain fire in a pattern resembling the TD **reward prediction error**.

## Threads

- [[behaviourism]] — Skinner's operant conditioning, learning shaped by reward and punishment, is the psychological ancestor of reinforcement learning.
- [[neuroscience]] — Dopamine neurons signal reward prediction errors much like temporal-difference learning algorithms.
- [[game-theory]] — Multi-agent reinforcement learning studies how learning agents reach equilibria in games.
