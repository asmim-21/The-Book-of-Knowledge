---
title: Large language models
summary: AI trained on vast text to predict the next word — and in doing so, learning patterns of human language and thought.
order: 6
---

A **large language model (LLM)** is a neural network, usually with billions or trillions of parameters, trained on enormous quantities of text to **predict the next token** — a word or fragment of a word — given everything that came before. That single, simple objective, pursued at vast scale, turns out to produce systems that can translate, summarise, answer questions, write code, explain jokes, and carry on conversations. Since the public release of **ChatGPT** in November 2022, LLMs have become the most widely used form of AI and one of the fastest-adopted technologies in history, and they have reopened old questions about language, meaning and mind.

## Who and when

Language models are older than they look. In 1913 the Russian mathematician **Andrey Markov** counted sequences of vowels and consonants in Pushkin's *Eugene Onegin*, founding the study of **Markov chains**. Claude Shannon (1948, 1951) generated pseudo-English by sampling letters and words according to their statistics and measured the entropy of English by having people guess the next letter. For decades, **n-gram** models — which predict a word from the previous one, two or three — powered speech recognition and machine translation, championed at IBM by **Frederick Jelinek** in the 1970s–90s.

The neural era began with **Yoshua Bengio** and colleagues' **neural probabilistic language model** (2003), which learned a vector for each word. **Tomáš Mikolov**'s **word2vec** (Google, 2013) made such **word embeddings** famous (see [[comp-llm-embeddings]]). **Recurrent neural networks** and LSTMs, and the **sequence-to-sequence** models with **attention** of 2014–15 (Dzmitry Bahdanau, Kyunghyun Cho and Bengio), improved translation.

The decisive step was the **transformer**, introduced by eight Google researchers led by **Ashish Vaswani** in the 2017 paper "Attention Is All You Need" (see [[comp-llm-transformer]]). OpenAI's **GPT** ("generative pre-trained transformer", 2018), Google's **BERT** (2018), **GPT-2** (2019), whose staged release was justified by fears of misuse, and **GPT-3** (2020), with 175 billion parameters, showed that scaling up produced startling abilities, including **in-context learning**: performing new tasks from a few examples in the prompt. **InstructGPT** (2022) and ChatGPT added fine-tuning from human feedback to make models follow instructions. Since then many organisations — OpenAI, Anthropic, Google DeepMind, Meta, Mistral in France, and Chinese labs such as DeepSeek, Alibaba (Qwen) and Moonshot — have released models, some with openly available weights.

## The core idea

Training happens in stages:

- **Pre-training** — the model reads trillions of tokens of text (web pages, books, code, scientific papers) and is trained by **self-supervised learning** to predict each next token. Nobody labels the data; the text itself supplies the answers. To predict well, the model must implicitly learn grammar, facts, styles of argument and something about the world the text describes.
- **Fine-tuning** — the pre-trained model is trained further on curated examples of helpful dialogue (**supervised fine-tuning**) and then shaped by **reinforcement learning from human feedback (RLHF)** or related methods (see [[comp-llm-alignment]]).
- **Inference** — given a **prompt**, the model produces a probability distribution over the next token, **samples** one, appends it and repeats. A **temperature** setting controls how adventurous the sampling is.

The model has a **context window** — the amount of text it can attend to at once — which grew from about 2,000 tokens in GPT-3 to hundreds of thousands or more in later models.

## How it works inside

Text is split into **tokens** by algorithms such as **byte-pair encoding**. Each token becomes a vector (an **embedding**). These vectors pass through dozens of transformer **layers**, each combining **self-attention** — letting every token gather information from relevant earlier tokens — with a **feed-forward network**. The final layer outputs scores for every token in the vocabulary. The model's "knowledge" is stored diffusely across its billions of **weights**. Researchers in **mechanistic interpretability** try to reverse-engineer these weights, finding, for example, **induction heads** that copy patterns from earlier in the context, and interpretable **features** representing concepts.

## Key developments and examples

- **Scaling laws** — performance improves predictably with more parameters, data and compute (see [[comp-llm-scaling]]).
- **Emergent abilities** — some skills appear to arise suddenly at certain scales, though a 2023 paper by Rylan Schaeffer and colleagues argued this partly reflects how abilities are measured.
- **Chain-of-thought** — prompting models to reason step by step (Jason Wei and colleagues, 2022) improves performance on maths and logic. **Reasoning models**, from OpenAI's o1 (2024) and DeepSeek's R1 (January 2025) onwards, are trained with reinforcement learning to produce long chains of reasoning before answering.
- **Multimodality** — models now take in and produce images, audio and video as well as text.
- **Tools and agents** — LLMs can call search engines, calculators and code interpreters, and act as **agents** that carry out multi-step tasks.
- **Retrieval-augmented generation (RAG)** — supplying relevant documents at query time to ground answers in sources.
- **Machine translation** — LLMs now translate between hundreds of languages, and projects such as Meta's No Language Left Behind (2022) and Masakhane, a grassroots network of African researchers, focus on low-resource languages that commercial systems long ignored.
- **Science and mathematics** — language models assist with literature review, write analysis code and, in combination with formal proof checkers, have begun to help mathematicians find and verify proofs.

## Key terms

- **Token** — the unit of text a model processes, often a word piece.
- **Parameter / weight** — a learned number in the network.
- **Pre-training / fine-tuning** — broad learning from raw text versus targeted later training.
- **Prompt** — the input text that a model continues or responds to.
- **Context window** — how much text a model can consider at once.
- **Hallucination** (or **confabulation**) — fluent but false output, such as invented citations.
- **In-context learning** — learning a task from examples in the prompt without changing weights.
- **Open weights** — models whose parameters are publicly released.
- **Foundation model** — a large model trained on broad data and adapted to many tasks, a term coined at Stanford in 2021.

## Criticisms and debates

- **Do they understand?** In "On the Dangers of Stochastic Parrots" (2021), **Emily Bender**, **Timnit Gebru**, Angelina McMillan-Major and Margaret Mitchell argued that LLMs stitch together linguistic forms without reference to meaning. Others point to evidence that models build internal representations of the world — such as a model trained on the board game Othello forming an internal map of the board (Kenneth Li and colleagues, 2022). The debate echoes Searle's Chinese Room and Saussure's view that meaning arises from relations between signs.
- **Hallucination and reliability** — models can state falsehoods confidently, a serious problem in law, medicine and education.
- **Bias** — models absorb stereotypes in their training text.
- **Copyright and consent** — authors, artists and news organisations have sued AI companies over training on their work without permission; courts in several countries are still deciding.
- **Labour and energy** — training relies on low-paid data workers, often in the Global South, and on data centres that use large amounts of electricity and water.
- **Language inequality** — most training data is in English and a few other major languages, so models serve speakers of the world's 7,000 or so other languages less well, although multilingual and regional models are spreading.
- **Concentration of power** — training frontier models costs hundreds of millions of dollars, concentrating capability in a few companies and states.

## Legacy and why it matters now

LLMs have changed how people write, code, search and learn, and how scientists, lawyers and doctors work. They have given linguists and cognitive scientists a new object of study — a system that learns language from exposure alone — challenging Noam Chomsky's arguments that humans need an innate grammar to do so, a claim Chomsky himself vigorously disputes. They raise urgent questions about truth, authorship, education and work. And they are increasingly the engine of **AI agents** that act in the world, making alignment and governance central concerns.

## Threads

- [[aiethics]] — LLMs inherit the biases of their data, making fairness and prompting for bias mitigation urgent.
- [[chomsky]] — Language models learning grammar from data alone challenge Chomsky's poverty-of-the-stimulus argument for innate grammar.
- [[deconstruction]] — Derrida's claim that meaning is endlessly deferred along chains of signs is often invoked to describe text generated from text.
- [[comp-ai-turingtest]] — Chatbots built on LLMs have reignited debate over whether passing for human shows understanding.
- [[cognitive]] — Cognitive scientists now test language models with psychology experiments and use them as models of human language processing.
- [[prog-opensource]] — The release of open-weight models revived the open-source debate over sharing powerful software.
