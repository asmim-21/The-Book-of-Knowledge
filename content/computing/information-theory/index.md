---
title: Information theory
summary: "Shannon: information can be measured in bits, and transmitted reliably through noise."
order: 3
---

**Information theory** is the mathematical study of how information can be **measured**, **compressed**, **stored** and **transmitted**. It was created almost single-handedly by the American engineer and mathematician **Claude Shannon** (1916–2001) in a two-part paper of 1948, "A Mathematical Theory of Communication", published in the *Bell System Technical Journal*. The paper defined information as a quantity, introduced the **bit** as its unit, and proved two astonishing theorems: that every source of messages has a hard limit to how far it can be compressed, and that every noisy channel has a definite **capacity** below which messages can be sent with as few errors as you like. Every phone call, Wi-Fi signal, streamed film, QR code and space probe relies on these results.

## Who and when

Shannon had already made one revolution. His 1937 MIT master's thesis, "A Symbolic Analysis of Relay and Switching Circuits" (published 1938), showed that **Boolean algebra** could describe and design circuits of electrical switches — the logical basis of all digital hardware (see [[symbolic-logic]]). During the Second World War he worked at **Bell Labs** on fire-control systems and cryptography, met Alan Turing when Turing visited in 1943, and wrote a classified report on the mathematics of secrecy, published in 1949 as "Communication Theory of Secrecy Systems", which proved that the **one-time pad** is unbreakable.

He built on earlier telegraph and telephone engineers. **Harry Nyquist** (1924, 1928) studied how fast signals could be sent over a line of given bandwidth, and **Ralph Hartley** (1928) proposed measuring information by the logarithm of the number of possible messages. Shannon's breakthrough was to bring in **probability**: information depends not on what a message means but on how **surprising** it is among the messages that might have been sent. **Warren Weaver**'s accessible introduction, published with the paper as the book *The Mathematical Theory of Communication* (1949), spread the ideas far beyond engineering. In parallel, **Norbert Wiener** developed related statistical theories of communication in *Cybernetics* (1948), and in the Soviet Union **Andrey Kolmogorov** became a leading champion and extender of Shannon's work.

## The core idea

Shannon deliberately set **meaning** aside. In his words, the semantic aspects of communication are "irrelevant to the engineering problem". What matters is that a message is chosen from a set of possibilities. If there are two equally likely messages — heads or tails, yes or no — learning which one occurred gives **one bit** of information. Eight equally likely possibilities need three bits (since 2³ = 8). The word "bit", short for *binary digit*, was suggested by his Bell Labs colleague **John Tukey**.

When possibilities are not equally likely, the average information per symbol is the **entropy**:

H = − Σ *p*ᵢ log₂ *p*ᵢ

where *p*ᵢ is the probability of the *i*th symbol. A fair coin has entropy 1 bit; a coin that lands heads 99 per cent of the time has entropy of only about 0.08 bits, because its results are rarely surprising. English text, because letters and words are highly predictable, carries far less than the log₂ 27 ≈ 4.75 bits per character it could carry if letters were random; Shannon's 1951 experiments, asking people to guess the next letter, estimated roughly one bit per letter. According to a well-known anecdote, John von Neumann advised Shannon to call his measure "entropy" because the formula matched **Boltzmann**'s and Gibbs's entropy in [[thermodynamics]] — and because nobody really knew what entropy was, so he would win any argument.

## How it works: Shannon's model and theorems

Shannon pictured every communication system as a chain: an **information source** produces a message; a **transmitter** encodes it as a signal; the signal passes through a **channel** where **noise** corrupts it; a **receiver** decodes it; and it reaches its **destination**. On this model he proved:

- **The source coding theorem** — a source with entropy *H* bits per symbol can be compressed to about *H* bits per symbol on average, and no further, without losing information (see [[compression]]).
- **The noisy-channel coding theorem** — every channel has a **capacity** *C*. If you send at any rate below *C*, there exist codes that make the probability of error as small as you like; above *C*, reliable communication is impossible (see [[channel-capacity]]).
- **The Shannon–Hartley theorem** — for a channel of bandwidth *B* hertz with signal-to-noise ratio *S*/*N*, capacity is *C* = *B* log₂(1 + *S*/*N*) bits per second.

The coding theorem was an **existence proof**: Shannon showed that good codes exist (by averaging over randomly chosen codes) but not how to build practical ones. Finding them took half a century, from **Richard Hamming**'s error-correcting codes (1950) and **Reed–Solomon codes** (1960) to **turbo codes** (Berrou, Glavieux and Thitimajshima, 1993), the rediscovery of Robert Gallager's 1960 **low-density parity-check (LDPC) codes**, and **polar codes**, invented by the Turkish engineer **Erdal Arıkan** (2009) and adopted in 5G mobile networks. Modern codes come within a whisker of the Shannon limit.

## Key examples

- **Morse code** gave the most frequent letter, E, the shortest code (a single dot) — an intuitive version of efficient coding.
- **ZIP files, PNG images** and **FLAC audio** are lossless compression; **JPEG** and **MP3** discard information people are unlikely to notice.
- **Voyager** spacecraft, now beyond the heliosphere, still return data because of powerful error-correcting codes.
- **QR codes** and CDs use Reed–Solomon codes, so a scratched disc or smudged code still reads correctly.
- **DNA** has been analysed as an information-storing code, and researchers have stored digital files in synthetic DNA.

## Key terms

- **Bit** — the information gained from one choice between two equally likely options.
- **Entropy** — the average surprise, or uncertainty, of a source, in bits per symbol.
- **Redundancy** — the part of a message that is predictable and could be removed; also what lets errors be corrected.
- **Channel capacity** — the maximum reliable rate of communication through a noisy channel.
- **Signal-to-noise ratio** — the strength of the signal compared with background noise.
- **Mutual information** — how much knowing one variable reduces uncertainty about another.
- **Error-correcting code** — a way of adding structured redundancy so that errors can be detected and fixed.
- **Kolmogorov complexity** — the length of the shortest program that produces a given string.

## Criticisms and debates

Shannon himself warned against the "bandwagon" of applying information theory loosely to psychology, biology and the social sciences (in a short 1956 editorial of that name). Critics argue that a theory that ignores meaning cannot explain communication between people; semioticians, linguists and philosophers such as **Fred Dretske** (*Knowledge and the Flow of Information*, 1981) and **Luciano Floridi** have tried to build theories of **semantic information** on top of Shannon's. In biology, the claim that genes "carry information" is useful but contested, since the "meaning" of a gene depends on its cellular context.

The link between information and physical entropy is also debated. **Rolf Landauer** (1961) argued that erasing one bit must dissipate at least *kT* ln 2 of energy as heat — **Landauer's principle**, experimentally supported in 2012 — and physicist **John Archibald Wheeler** went further with his slogan "**it from bit**" (1989), the speculative idea that physical reality itself is built from information.

## Legacy and why it matters now

Shannon's theory made the digital age possible by showing that any message — text, sound, image — can be turned into bits and sent anywhere with near-perfect fidelity. It shaped cryptography, statistics, neuroscience, genetics and linguistics. In machine learning, the **cross-entropy loss** used to train language models is a Shannon quantity, and the close link between **prediction** and **compression** — a good predictor of text is a good compressor of it — is one way of understanding what [[large-language-models]]s do.

## Threads

- [[large-language-models]] — LLMs are trained to predict text — compression and prediction are central ideas from Shannon.
- [[feedback-loops]] — Wiener's cybernetics and Shannon's information theory appeared in the same year and shared the language of signal and noise.
- [[structural-linguistics]] — Shannon's insistence that information lies in choice among alternatives parallels Saussure's view that signs mean by difference.
- [[quantum-mechanics]] — Quantum information theory, built on qubits and entanglement, generalises Shannon's theory to quantum systems.
- [[cryptography]] — Shannon's 1949 secrecy paper founded the mathematical theory of cryptography.
- [[probability]] — Entropy is defined by probabilities, making information theory a branch of applied probability.
