---
title: Computing & AI
summary: Information, computation and machines that learn — the newest chapter of the book.
color: "#d99a00"
order: 16
---

**Computing** is the study of **information and the processes that transform it**: what can be calculated, how quickly, by what kind of machine, and what happens when those machines are woven into human life. It is at once a branch of mathematics (the theory of computation), a branch of engineering (the design of hardware and software), a natural science of sorts (studying how information behaves, in silicon and in cells) and, increasingly, a social science, because algorithms now decide what we read, who gets a loan and how wars are fought. **Artificial intelligence (AI)**, the attempt to build machines that perceive, reason, learn and act, grew out of computing in the 1950s and has become its most visible frontier.

The word *computer* originally meant a person. From the seventeenth century until the 1950s, "computers" were clerks — very often women — who performed calculations by hand for astronomers, navies, insurers and, during the Second World War, ballistics and codebreaking teams. The modern electronic computer automated their work, and in doing so turned calculation from a scarce skill into something almost free.

## What the field studies

Computing asks a small number of deep questions:

- **What is computable?** Some problems can be solved by a mechanical procedure; others provably cannot. This is the territory of [[computability]], Alonzo Church and Kurt Gödel.
- **What is efficiently computable?** A problem may be solvable in principle but take longer than the age of the universe. **Complexity theory** sorts problems by the resources — time and memory — they demand, and contains the most famous open problem in the field, **P versus NP**.
- **What is information?** Claude Shannon's [[information-theory]] showed that information can be measured, compressed and transmitted reliably through noise.
- **How do we build machines that do it?** From gears and relays to valves, transistors and qubits, [[computing-machines]] traces the physical engines of computation.
- **How do we tell machines what to do?** [[programming]] studies the languages, abstractions and engineering practices by which humans write instructions that machines can follow.
- **How do machines talk to each other?** [[internet]] covers networking, the Web, cryptography and the platforms built on them.
- **Can machines think, learn or understand?** This is the question of [[artificial-intelligence]], [[large-language-models]] and, older still, [[cybernetics]].
- **What should machines be allowed to do?** [[ai-ethics]] asks about bias, privacy, accountability and safety.

## Main branches

- **Theory of computation** — automata, computability, complexity, formal languages and logic.
- **Algorithms and data structures** — the design and analysis of [[algorithms]]: sorting, searching, graphs, optimisation.
- **Computer architecture and systems** — processors, memory, operating systems, distributed systems and networks.
- **Programming languages and software engineering** — how code is written, translated, tested and maintained.
- **Information theory, coding and cryptography** — measuring, compressing, protecting and hiding information.
- **Artificial intelligence and machine learning** — search, reasoning, perception, language and learning from data.
- **Human–computer interaction** — how people actually use machines, drawing on psychology, design and ethnography.
- **Computational science** — simulation in physics, climate, biology and economics; bioinformatics; digital humanities.

## Key concepts

- **Algorithm** — a finite, precise, step-by-step procedure for solving a problem.
- **Bit** — a binary digit, 0 or 1; Shannon's unit of information.
- **Abstraction** — hiding detail behind a simpler interface, so that a programmer can write `print` without thinking about voltages. Computing is a tower of abstractions, from transistors to logic gates to machine code to high-level languages to apps.
- **Universality** — a single general-purpose machine can imitate any other machine, given the right program. This is why one phone can be a camera, a map and a piano.
- **Turing completeness** — the property of any system (a programming language, a spreadsheet, even a card game) capable of universal computation.
- **Complexity** — how the cost of solving a problem grows with its size, written in **Big O notation**.
- **Recursion** — defining something in terms of a smaller version of itself.
- **Feedback** — the output of a system loops back to adjust its input, the core idea of cybernetics and control.
- **Model** — in machine learning, a mathematical function with adjustable **parameters** that is fitted to data and then used to make predictions.

## A short history across cultures

The roots of computing are ancient and global. Babylonian scribes wrote step-by-step procedures for solving equations on clay tablets around 1800 BCE. **Euclid**'s *Elements* (c. 300 BCE) contains what may be the oldest algorithm still in daily use, for finding the greatest common divisor. The Indian prosodist **Pingala** (dates uncertain, often placed in the last centuries BCE) enumerated poetic metres using patterns of short and long syllables that amount to binary numbers. The Greek **Antikythera mechanism** (c. 2nd–1st century BCE), a bronze geared device found in a shipwreck, modelled the motions of the Sun, Moon and probably planets. Chinese merchants refined the **suanpan** abacus, and the Inca kept census and tribute records on knotted cords called **khipu** (*quipu*).

In ninth-century Baghdad, **Muhammad ibn Musa al-Khwarizmi** wrote treatises on Hindu–Arabic numerals and on *al-jabr*; the Latin form of his name, *Algoritmi*, gave us "algorithm" (see [[islamic-golden-age]]). In 1206 the engineer **Ismail al-Jazari** described programmable automata driven by water and pegged cylinders. In Europe, **Blaise Pascal** (1642) and **Gottfried Wilhelm Leibniz** (1670s) built mechanical calculators, and Leibniz championed binary arithmetic, noting parallels with the hexagrams of the Chinese *I Ching*. Joseph-Marie **Jacquard**'s loom (1804) used punched cards to weave patterns, an idea **Charles Babbage** borrowed for his never-completed **Analytical Engine** (designed from 1834), for which **Ada Lovelace** wrote the first published program in 1843. George **Boole**'s algebra of logic (1854) supplied the mathematics of true and false.

The twentieth century made computing real. In 1936 **Alan Turing** and **Alonzo Church** defined computation mathematically. In 1937–38 **Claude Shannon** showed that Boolean logic could be built from electrical switches. The Second World War produced **Konrad Zuse**'s Z3 in Berlin (1941), the British **Colossus** codebreaking machines (1943–44) and the American **ENIAC** (1945). **John von Neumann**'s 1945 report described the **stored-program** design still used today, first run on the **Manchester Baby** in 1948. Australia's **CSIRAC** (1949) was among the first stored-program computers and, in 1951, among the first to play music. The **transistor** (1947), **integrated circuit** (1958–59) and **microprocessor** (1971) shrank machines from rooms to fingernails, following **Moore's law**. **Grace Hopper**'s compilers and **John Backus**'s FORTRAN (1957) made programming human-readable. The **ARPANET** (1969), **TCP/IP** (1974–83) and **Tim Berners-Lee**'s **World Wide Web** (1989–91) connected the machines. Meanwhile AI, named at a 1956 workshop at Dartmouth College, passed through cycles of hype and "winter" until **deep learning** (from 2012) and **large language models** (from 2018) made it a general-purpose technology. Today computing is genuinely global: chips are fabricated chiefly in Taiwan and South Korea using Dutch lithography machines, India is a software superpower, and China is one of the two leading centres of AI research.

## Methods

Computing combines very different ways of knowing. **Mathematical proof** establishes what algorithms do and what is impossible. **Engineering** builds and measures systems, using benchmarks, testing and debugging. **Experiment** dominates machine learning, where models are trained, evaluated on held-out data and compared on shared benchmarks. **Simulation** lets scientists run worlds — climates, galaxies, epidemics — inside the machine. And **design and social research** (usability studies, ethnography, audits of algorithms) study computing as something people live with.

## Why it matters and how it connects

Computing has become the infrastructure of almost every other field in this book. It grew from [[symbolic-logic]] and [[godel-incompleteness]]'s limits on formal systems; it borrowed the idea of the neuron from [[neuroscience]] and the idea of reinforcement from [[behaviourism]]; Shannon's entropy mirrors the entropy of [[thermodynamics]]; DNA turned out to be a code, linking [[genetics]] to information theory; and [[cognitive-psychology]] psychology was born treating the mind as an information processor, sharpening the old [[mind-body-problem]] problem. Economists debate whether AI is the next wave of [[creative-destruction]], and political theorists ask what algorithmic power means for [[democracy]] and [[human-rights]]. Language models revive the questions of [[structural-linguistics]], [[universal-grammar]] and [[linguistic-relativity]] about how meaning works.

Above all, computing raises a new version of the oldest philosophical question: what is a mind? Every chapter in this subject — from Turing's paper machines to today's chatbots — is partly an answer.

## Threads

- [[mathematics]] — Computing began as a branch of mathematics and remains, at its core, applied logic.
- [[physics]] — Every computer is a physical system, and physics sets the ultimate limits on speed, energy and miniaturisation.
- [[language]] — Programming languages, formal grammars and language models make language central to computing.
- [[philosophy]] — Computing gives concrete form to questions about mind, knowledge, logic and ethics.
- [[economics]] — Software and AI reshape productivity, labour markets and the structure of firms.
