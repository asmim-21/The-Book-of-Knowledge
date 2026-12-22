---
title: Neural networks and deep learning
summary: Layers of artificial neurons that learn by adjusting their connections — from the perceptron to backpropagation and AlexNet.
order: 2
---

An **artificial neural network** is a computing system loosely inspired by the brain: many simple units ("neurons") arranged in **layers**, each computing a weighted sum of its inputs and passing the result through a non-linear **activation function**. The network **learns** by adjusting the **weights** of its connections. **Deep learning** means using networks with many layers, which learn increasingly abstract features — edges, then shapes, then objects — from raw data.

## Who and when

- **1943** — Warren McCulloch and Walter Pitts model neurons as threshold logic units.
- **1949** — the Canadian psychologist **Donald Hebb**'s *The Organization of Behavior* proposes that connections strengthen when neurons fire together, summarised as "cells that fire together wire together".
- **1958** — **Frank Rosenblatt** at Cornell builds the **perceptron**, a learning machine with adjustable weights, amid extravagant press coverage.
- **1969** — Minsky and Papert's *Perceptrons* proves that a single-layer perceptron cannot learn simple functions such as **XOR** (exclusive or), contributing to a long decline in neural network research.
- **1986** — **David Rumelhart**, **Geoffrey Hinton** and **Ronald Williams** popularise **backpropagation** for training multi-layer networks (earlier versions had been described by Seppo Linnainmaa, 1970, and Paul Werbos, 1974).
- **1989** — **Yann LeCun** at Bell Labs trains a **convolutional neural network** to read handwritten postcodes; its descendants read cheques in the 1990s.
- **1997** — Sepp Hochreiter and Jürgen Schmidhuber invent the **LSTM** (long short-term memory) network for sequences.
- **2009–12** — **Fei-Fei Li**'s **ImageNet** dataset of millions of labelled images, and **AlexNet**'s 2012 victory using GPUs, ignite the deep-learning revolution.

Hinton, LeCun and **Yoshua Bengio** shared the 2018 Turing Award as the "godfathers of deep learning".

## How it works

During training, the network makes a prediction, a **loss function** measures the error, and **backpropagation** uses the chain rule of calculus to compute how much each weight contributed to the error. **Gradient descent** then nudges every weight slightly to reduce it. Repeated over millions of examples, this tunes billions of parameters.

## A concrete example

A convolutional network for recognising faces slides small learned filters across an image. Early layers detect edges and colour blobs, middle layers detect eyes and noses, and later layers detect whole faces — a hierarchy no one programmed explicitly.

## Debates

Neural networks are **black boxes**: their decisions are hard to interpret, spurring the field of **interpretability**. They need vast data and energy. How closely they resemble real brains is contested; backpropagation, in particular, has no obvious biological counterpart.

## Threads

- [[calculus]] — Backpropagation is the chain rule of differential calculus applied to millions of parameters.
- [[art]] — Image-generating neural networks have reopened debates about creativity, style and authorship in art.
- [[comp-llm-transformer]] — The transformer is the neural network architecture behind today's language models.
