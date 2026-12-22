---
title: Tokens, embeddings and the distributional hypothesis
summary: How language models turn words into numbers — and the old linguistic idea that a word is known by the company it keeps.
order: 2
---

Computers cannot process words directly; they need numbers. Language models first split text into **tokens** and then represent each token as an **embedding** — a list of hundreds or thousands of numbers, a point in a high-dimensional **vector space** — in which words with similar meanings lie close together.

## Tokens

Modern models use **subword tokenisation**. **Byte-pair encoding (BPE)**, originally a data compression method described by Philip Gage in 1994 and adapted for neural translation by Rico Sennrich and colleagues in 2016, starts with individual characters and repeatedly merges the most frequent adjacent pair into a new token. Common words become single tokens; rare words are split into pieces ("unbelievable" might become "un", "believ", "able"). Tokenisation has quirks: languages written in scripts under-represented in training data often need many more tokens per sentence, making models slower and more expensive for their speakers, and it partly explains why models have struggled with tasks such as counting letters in a word.

## Embeddings

The idea behind embeddings is the **distributional hypothesis** of mid-century linguistics. The American linguist **Zellig Harris** (1954) argued that words with similar distributions — appearing in similar contexts — have similar meanings, and the British linguist **J. R. Firth** (1957) summed it up in his famous line: "You shall know a word by the company it keeps."

**Word2vec** (Tomáš Mikolov and colleagues, Google, 2013) learned embeddings by training a shallow network to predict words from their neighbours. The resulting vectors showed striking **analogies**: the vector for *king* minus *man* plus *woman* lands near *queen*; *Paris* minus *France* plus *Italy* lands near *Rome*.

In a transformer, a token begins with a fixed embedding, but each layer updates it based on context, producing **contextual embeddings**: "bank" in "river bank" and "bank loan" ends up in different places.

## A concrete example

**Semantic search** converts documents and queries into embeddings and retrieves the documents nearest the query, so a search for "how to fix a flat tyre" can find a page titled "repairing a bicycle puncture" with no words in common.

## Debates

In 2016, Tolga Bolukbasi and colleagues showed that embeddings trained on news text completed "man is to computer programmer as woman is to…" with "homemaker", revealing how embeddings absorb social stereotypes. Philosophers and linguists debate whether meaning as position in a web of relations is real meaning, or merely a map of usage that lacks **reference** to the world.

## Threads

- [[culturalrel-race]] — Embeddings absorb the racial and gender stereotypes of their training text, a measurable trace of cultural bias.
- [[comp-info-compression]] — Byte-pair encoding, now used to tokenise text for language models, began as a data compression algorithm.
