---
title: Artificial intelligence
summary: Machines that learn from data — neural networks, reinforcement learning, deep learning.
order: 5
---

**Artificial intelligence (AI)** is the project of building machines that do things which, if a person did them, we would call intelligent: perceiving, reasoning, planning, learning, using language, acting in the world. It is both an engineering discipline, producing systems that translate languages, diagnose disease and drive cars, and a scientific and philosophical enterprise, testing theories of what intelligence is. Since about 2012 one approach — **machine learning**, and in particular **deep learning** with artificial **neural networks** — has dominated the field and turned AI into a general-purpose technology on the scale of electricity.

## Who and when

Dreams of artificial beings are ancient: the bronze giant **Talos** of Greek myth, the mechanical figures in Chinese texts such as the *Liezi*, al-Jazari's programmable automata (1206), the Jewish legend of the **golem** and the clockwork automata of eighteenth-century Europe. **Mary Shelley**'s *Frankenstein* (1818) and Karel Čapek's play *R.U.R.* (1920), which coined the word **robot** (from Czech *robota*, forced labour), framed the anxieties.

The scientific field has clear origins. In 1943 **Warren McCulloch** and **Walter Pitts** modelled neurons as logic gates. In 1950 **Alan Turing** published "Computing Machinery and Intelligence", proposing the **imitation game** (see [[turing-test]]). In the summer of 1956, **John McCarthy**, **Marvin Minsky**, **Claude Shannon** and **Nathaniel Rochester** organised the **Dartmouth Summer Research Project on Artificial Intelligence**, where McCarthy's term "artificial intelligence" was adopted. Their proposal conjectured that every aspect of learning or intelligence could in principle be described so precisely that a machine could simulate it.

## The core idea and its two great traditions

AI has always had two competing approaches.

- **Symbolic AI** ("good old-fashioned AI", or **GOFAI**, as the philosopher John Haugeland called it in 1985) holds that intelligence is the manipulation of **symbols** by explicit rules. **Allen Newell**, **Herbert Simon** and **Cliff Shaw**'s **Logic Theorist** (1956) proved theorems from *Principia Mathematica*; their **General Problem Solver** (1957) searched for solutions by means–ends analysis. This tradition led to **expert systems** in the 1970s and 80s (see [[symbolic-ai]]).
- **Connectionism** holds that intelligence emerges from many simple units, like neurons, whose connections are **learned** from data. **Frank Rosenblatt**'s **perceptron** (1958) learned to classify simple patterns. After decades in the shadows, this approach returned as **deep learning** (see [[neural-networks]]).

A third strand, **reinforcement learning**, studies agents that learn by trial, error and reward (see [[reinforcement-learning]]), and a fourth, **probabilistic AI**, pioneered by **Judea Pearl**'s **Bayesian networks** (1980s), handles uncertainty and causation.

## How machine learning works

Instead of being programmed with rules, a machine-learning system is given **data** and a **model** — a mathematical function with many adjustable **parameters** — and an **objective** measuring how wrong its outputs are. A **training** algorithm, usually **gradient descent**, nudges the parameters to reduce the error, example after example. The main kinds are:

- **Supervised learning** — learning from labelled examples (photos tagged "cat" or "dog").
- **Unsupervised** and **self-supervised learning** — finding structure in unlabelled data, for instance by predicting missing words in text, the basis of [[large-language-models]]s.
- **Reinforcement learning** — learning actions from rewards.

The test of a model is **generalisation**: performing well on new data it has not seen. A model that memorises its training data but fails on new data is **overfitting**.

## A short history: summers and winters

AI has moved in cycles of optimism and disappointment.

- **1956–early 1970s: the first summer.** Programs played draughts (Arthur Samuel's checkers player, which learned from self-play), solved algebra problems and conversed in limited worlds (Terry Winograd's **SHRDLU**, 1970). Joseph Weizenbaum's **ELIZA** (1966) imitated a psychotherapist with simple pattern matching, and people confided in it anyway — the **ELIZA effect**. Simon predicted in 1965 that machines would be able to do any work a man can do within twenty years.
- **The first AI winter (mid-1970s).** In 1969 Minsky and Seymour Papert's book *Perceptrons* showed the limits of single-layer networks. In Britain the **Lighthill Report** (1973) criticised AI's failure to meet its promises, and funding was cut there and in the United States.
- **1980s: expert systems.** Companies built rule-based systems such as DEC's **XCON** to configure computers. Japan launched the **Fifth Generation Computer Systems** project (1982–92), based on logic programming. When expert systems proved brittle and specialised Lisp-machine hardware collapsed in 1987, a **second winter** followed.
- **1990s–2000s: statistical AI.** Machine learning, probabilistic reasoning and more computing power brought steady progress. IBM's **Deep Blue** defeated world chess champion **Garry Kasparov** in 1997, using massive search rather than learning.
- **2012 onwards: deep learning.** **AlexNet**, by Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, won the ImageNet image-recognition competition by a wide margin using a deep convolutional network trained on GPUs. Speech recognition, translation and image recognition leapt forward. DeepMind's **AlphaGo** defeated Go champion **Lee Sedol** 4–1 in Seoul in March 2016. **AlphaFold 2** (2020) predicted protein structures with near-experimental accuracy, and **Demis Hassabis** and **John Jumper** shared the 2024 Nobel Prize in Chemistry with David Baker; the same year **Geoffrey Hinton** and **John Hopfield** won the Nobel Prize in Physics for foundational work on neural networks.
- **2017 onwards: transformers and generative AI.** The **transformer** architecture led to large language models and to image, music and video generators. **ChatGPT**, released by OpenAI in November 2022, brought AI to hundreds of millions of people, and labs in the United States, China, Europe and elsewhere now compete to build ever more capable general-purpose models.

## Key terms

- **Machine learning** — systems that improve at a task through experience with data.
- **Neural network** — layers of simple connected units whose weights are learned.
- **Deep learning** — machine learning with many-layered neural networks.
- **Training / inference** — learning the parameters versus using the trained model.
- **Gradient descent** — adjusting parameters step by step in the direction that reduces error.
- **Overfitting** — fitting training data too closely and failing on new data.
- **Narrow vs general AI** — systems specialised for one task versus a hypothetical **artificial general intelligence (AGI)** matching humans across tasks.
- **Agent** — a system that perceives its environment and acts to achieve goals.
- **Moravec's paradox** — what is hard for humans (chess, algebra) is often easy for machines, and what is easy for a toddler (walking, picking up objects) is hard; noted by Hans Moravec and others in the 1980s.

## Criticisms and debates

- **Can machines really think?** The philosopher **Hubert Dreyfus** (*What Computers Can't Do*, 1972) argued, drawing on Heidegger and Merleau-Ponty, that human intelligence rests on embodied, intuitive know-how that rules cannot capture. **John Searle**'s **Chinese Room** argument (1980) claims that manipulating symbols, however skilfully, is not understanding.
- **Symbols versus learning.** Critics such as **Gary Marcus** argue that deep learning lacks robust reasoning and needs to be combined with symbolic methods (**neurosymbolic AI**); others, following **Rich Sutton**'s essay "The Bitter Lesson" (2019), argue that general methods that scale with computation have always won in the end.
- **Hype and harm.** Each AI summer has brought inflated promises. Today's debates concern bias, surveillance, misinformation, labour, energy use, concentration of power and the long-term risks of systems more capable than humans (see [[ai-ethics]]).

## Legacy and why it matters now

AI is now embedded in search engines, phones, medicine, science, finance and warfare. It is changing how science itself is done — from protein structure to weather forecasting and mathematics — and forcing every field to ask which human abilities are distinctive. The old questions of the [[mind-body-problem]] problem, of what knowledge and understanding are, and of what we owe to minds unlike our own, have become practical.

## Threads

- [[large-language-models]] — LLMs are the latest leap in deep learning.
- [[heros-journey]] — Golems, Talos and other artificial beings of myth anticipated the hopes and fears now attached to AI.
- [[existentialism]] — Dreyfus's critique of AI drew on Heidegger's account of skilful, embodied being-in-the-world.
- [[medicine]] — Machine learning now reads scans, flags disease risk and speeds drug discovery, raising new questions of evidence and trust.
- [[graphs]] — Classic AI planning and game-playing programs search vast graphs of possible states.
- [[computing-machines]] — The deep-learning revolution was unlocked by GPUs originally built for video games.
