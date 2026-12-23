---
title: The transformer and attention
summary: The 2017 architecture that lets every word look at every other word, and the engine of nearly all modern AI.
order: 1
---

The **transformer** is a neural network architecture introduced in the 2017 paper "Attention Is All You Need" by **Ashish Vaswani**, **Noam Shazeer**, **Niki Parmar**, **Jakob Uszkoreit**, **Llion Jones**, **Aidan Gomez**, **Łukasz Kaiser** and **Illia Polosukhin**, mostly at Google. Designed for machine translation, it became the foundation of large language models and is now used for images, audio, proteins and robotics. The "T" in GPT stands for transformer.

## The problem it solved

Earlier language networks, **recurrent neural networks (RNNs)** and LSTMs, read text one word at a time, carrying a running summary forward. This was slow, because it could not be parallelised, and they struggled to connect words far apart. In 2014–15, **Dzmitry Bahdanau**, Kyunghyun Cho and Yoshua Bengio added an **attention** mechanism that let a translation model look back at relevant words of the source sentence. The transformer's insight was to drop recurrence altogether and build the whole network from attention.

## How it works

Each token's embedding is turned into three vectors: a **query** ("what am I looking for?"), a **key** ("what do I contain?") and a **value** ("what information do I pass on?"). For each token, the model compares its query with every other token's key; the resulting scores, normalised by a **softmax** function, decide how much of each token's value to blend in. This is **self-attention**. In the sentence "The animal didn't cross the street because it was too tired", attention lets "it" draw heavily on "animal".

- **Multi-head attention** runs several attention operations in parallel, so different heads can track different relationships — grammar, reference, topic.
- **Positional encodings** add information about word order, since attention by itself ignores order.
- Each layer combines attention with a **feed-forward network**, **residual connections** and **layer normalisation**; large models stack dozens or more of these layers.
- **Decoder-only** transformers (like GPT) use **causal masking** so each token can only attend to earlier ones, suited to generating text. **Encoder** models (like BERT) see the whole sentence at once, suited to understanding.

## Why it mattered

Because every token is processed simultaneously, transformers run efficiently on GPUs, which allowed training on vastly more data. The cost is that attention compares every token with every other, so computation grows **quadratically** with the length of the text — a major research problem.

## Where it shows up today

**Vision transformers** (2020) treat image patches like words. AlphaFold 2 uses attention-based modules to reason about protein structure. Speech recognisers, music generators and robot controllers use transformers.

## Threads

- [[structural-linguistics]] — Attention computes each word's meaning from its relations to the other words around it, echoing structural linguistics.
- [[tokens]] — Transformers operate on token embeddings, refining them layer by layer through attention.
