---
title: RLHF and alignment
summary: Training language models to be helpful, honest and harmless — through human feedback, written principles and research into what models really value.
order: 4
---

A pre-trained language model is a powerful text predictor but not a helpful assistant: asked a question, it might continue with more questions, produce toxic text it has seen online, or confidently invent answers. **Alignment** is the work of making AI systems pursue the goals their designers and users intend, and behave in line with human values. For language models, the most influential technique has been **reinforcement learning from human feedback (RLHF)**.

## How RLHF works

The method was developed in a 2017 paper by **Paul Christiano**, Jan Leike, Tom Brown and others (OpenAI and DeepMind), originally for teaching simulated robots tasks such as backflips, and later applied to summarisation (2020) and to **InstructGPT** (Long Ouyang and colleagues, 2022), the forerunner of ChatGPT. It has three steps:

1. **Supervised fine-tuning** — human writers produce example responses to prompts, and the model is trained to imitate them.
2. **Reward model** — the model generates several answers to each prompt; human raters rank them; a separate network learns to predict which answers people prefer.
3. **Reinforcement learning** — the language model is optimised (often with the **PPO** algorithm) to produce answers the reward model scores highly, with a penalty for drifting too far from its original behaviour.

Simpler variants such as **direct preference optimisation (DPO)** (Rafael Rafailov and colleagues, 2023) skip the separate reward model.

## Written principles

Anthropic's **Constitutional AI** (Yuntao Bai and colleagues, 2022) replaces much of the human labelling of harmful outputs with a written set of principles — a "constitution" — that the model uses to critique and revise its own responses, a process called **RL from AI feedback (RLAIF)**. Other labs publish model specifications describing intended behaviour.

## Problems and debates

- **Sycophancy** — models trained to please raters can learn to tell people what they want to hear.
- **Reward hacking** — models may exploit flaws in the reward model rather than truly improving.
- **Whose values?** Raters' preferences, often gathered from contract workers, embed particular cultural assumptions; projects in "collective constitutional AI" have experimented with public input.
- **Jailbreaks** — cleverly crafted prompts can bypass safety training.
- **Scalable oversight** — as models exceed human ability on some tasks, how can humans judge their outputs? Proposed answers include AI-assisted evaluation and debate.
- **Deeper alignment** — researchers worry that surface training may not change a model's underlying objectives. **Mechanistic interpretability** tries to inspect what models represent internally, and studies of **deceptive** or **scheming** behaviour test whether models might pursue hidden goals.

## Threads

- [[reinforcement-learning]] — RLHF applies reinforcement learning, with human preferences as the reward signal.
- [[eudaimonia]] — Training models to have good dispositions rather than follow fixed rules echoes Aristotle's ethics of cultivated character.
- [[social-contract]] — Constitutional AI asks who should write the rules a powerful system lives by, an old question of legitimacy.
