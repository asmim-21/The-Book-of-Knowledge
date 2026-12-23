---
title: Computing machines & hardware
summary: From the abacus and Babbage's engines to transistors, microchips and quantum processors — the physical engines of computation.
order: 8
---

A computer is an idea made physical. Turing's universal machine lives on paper, but real computation needs **hardware** — something that can store symbols and change them reliably, quickly and cheaply. The history of computing machines is the story of successive physical technologies — beads, gears, punched cards, relays, vacuum tubes, transistors, integrated circuits and now qubits — each making calculation faster, smaller and cheaper by many orders of magnitude. **Computer architecture**, the discipline that designs how these components are organised, is what turns raw physics into a programmable machine.

## Who and when: before electronics

Humans have always built aids to calculation. The **abacus** appears in Mesopotamia, Greece and Rome; the Chinese **suanpan** (in widespread use by the Ming dynasty) and Japanese **soroban** remain in use, and skilled operators can rival electronic calculators for addition. The Inca **khipu** recorded numbers in knotted cords using a base-ten system. The **Antikythera mechanism** (c. 2nd–1st century BCE), recovered from a Greek shipwreck in 1901, used at least thirty bronze gears to predict eclipses and the positions of heavenly bodies — an analogue computer unmatched for over a millennium.

The Scottish mathematician **John Napier** published logarithms in 1614 and "Napier's bones" for multiplication, leading to the **slide rule** (William Oughtred, 1620s), the engineer's computer until the 1970s. **Wilhelm Schickard** designed a calculating clock in 1623; **Blaise Pascal** built the *Pascaline* (1642) to help his tax-collector father; **Gottfried Wilhelm Leibniz** built the *stepped reckoner* (1670s–1690s), which could multiply. Joseph-Marie **Jacquard**'s loom (1804) was controlled by chains of punched cards — the first widely used programmable machine. **Charles Babbage** designed the **Difference Engine** (1820s) and the general-purpose **Analytical Engine** (from 1834), for which **Ada Lovelace** published the first computer program in 1843 (see [[babbage]]). In 1890 **Herman Hollerith**'s electrical punched-card tabulators processed the US census; his company later merged into what became **IBM**.

## The electronic revolution

The 1930s and 40s brought electromechanical and then electronic machines, many driven by war:

- **Konrad Zuse**'s **Z3** (Berlin, 1941) was the first working programmable, fully automatic digital computer, built from about 2,600 telephone relays and using binary floating-point arithmetic.
- The **Atanasoff–Berry Computer** (Iowa State, 1937–42) used vacuum tubes and binary arithmetic to solve linear equations, though it was not programmable.
- **Colossus** (1943–44), designed by the Post Office engineer **Tommy Flowers** at Bletchley Park, used around 1,600 and later 2,400 vacuum tubes to break the German Lorenz cipher. It remained secret until the 1970s.
- **ENIAC** (University of Pennsylvania, completed 1945, unveiled 1946), built by **J. Presper Eckert** and **John Mauchly**, used about 18,000 vacuum tubes. Its programmers — **Kathleen McNulty**, **Jean Jennings**, **Betty Snyder**, **Marlyn Wescoff**, **Frances Bilas** and **Ruth Lichterman** — configured it by setting switches and plugging cables, and were long left out of the story.
- **John von Neumann**'s *First Draft of a Report on the EDVAC* (1945) described the **stored-program** architecture, in which instructions and data share one memory (see [[stored-program-computer]]). The **Manchester Baby** ran the first stored program on 21 June 1948; Cambridge's **EDSAC** (1949), led by **Maurice Wilkes**, offered the first regular computing service.
- **CSIRAC**, built by Trevor Pearcey and Maston Beard at CSIR in Sydney, ran its first program in 1949 and is often described as the only intact survivor of the first generation of electronic computers; it is now held by Museums Victoria in Melbourne.
- The **UNIVAC I** (1951) and the **LEO I** (1951), built by the British catering firm J. Lyons & Co., were among the first commercial computers.

## How it works: the modern computer

Every digital computer is built from **logic gates** — AND, OR, NOT — which, as Claude Shannon showed in 1937–38, can implement Boolean algebra with switches. Gates combine into **adders**, **registers** and **memory cells**. A **central processing unit (CPU)** repeatedly **fetches** an instruction from memory, **decodes** it, **executes** it and stores the result, driven by a **clock** ticking billions of times a second. Around it sits a **memory hierarchy**, from tiny, fast **registers** and **caches** to larger main memory (RAM) and slow but vast storage (flash drives and hard disks), because fast memory is expensive and cheap memory is slow.

The **transistor**, invented at Bell Labs in 1947 by **John Bardeen**, **Walter Brattain** and **William Shockley**, replaced fragile, power-hungry vacuum tubes. The **integrated circuit** (Jack Kilby at Texas Instruments, 1958; Robert Noyce at Fairchild, 1959) put many transistors on one chip, and the **microprocessor** — the **Intel 4004** (1971), designed by **Federico Faggin**, **Ted Hoff**, **Stanley Mazor** and **Masatoshi Shima** for a Japanese calculator company, Busicom — put a whole CPU on one. **Moore's law** describes the doubling of transistors per chip roughly every two years (see [[microchips]]). Today's leading chips hold tens of billions of transistors.

## Key developments since 1970

- **Personal computers** — the Altair 8800 (1975), Apple II (1977), IBM PC (1981) and the graphical Macintosh (1984), whose windows and mouse came from **Xerox PARC** and, before that, **Douglas Engelbart**'s 1968 "Mother of All Demos".
- **RISC** — reduced instruction set computing (from IBM, Berkeley and Stanford in the late 1970s and 80s), whose descendant, the British **ARM** architecture (1985), now powers nearly every smartphone.
- **Parallelism** — when chips could no longer get faster by raising clock speeds (around 2005), designers added multiple **cores**.
- **GPUs** — graphics processors, built for video games by companies such as **NVIDIA** (founded 1993), turned out to be ideal for the matrix arithmetic of neural networks, and now drive the AI boom.
- **Supercomputers** — from Seymour Cray's machines (1960s–70s) to today's exascale systems performing over a quintillion operations per second, used for climate and nuclear simulation.
- **Quantum computers** — exploiting superposition and entanglement for certain problems (see [[quantum-computing]]).

## Key terms

- **Hardware / software** — the physical machine versus the programs it runs.
- **Logic gate** — a circuit computing a simple Boolean function.
- **CPU** — the processor that executes instructions.
- **Instruction set architecture (ISA)** — the vocabulary of operations a processor understands (x86, ARM, RISC-V).
- **Memory hierarchy** — layers of storage trading speed against size and cost.
- **Clock speed** — how many cycles per second a processor performs, measured in gigahertz.
- **Analogue vs digital** — computing with continuous quantities (gears, voltages) versus discrete symbols.
- **Fabrication (fab)** — the factory process of printing circuits onto silicon wafers using **photolithography**.
- **Von Neumann bottleneck** — the limit on speed set by moving data between processor and memory.

## Criticisms and debates

"Who invented the computer?" has no single answer, and the question has been fought over in courts and histories alike. A 1973 US court ruling (*Honeywell v. Sperry Rand*) invalidated the ENIAC patent and credited Atanasoff with key ideas; British historians stress Colossus and the Manchester machines; German historians emphasise Zuse. Historians such as **Janet Abbate**, **Mar Hicks** (*Programmed Inequality*, 2017) and **Jennifer Light** have shown how women's roles in early computing were erased as programming became a prestigious, male-dominated profession.

Hardware also has a heavy footprint. Chips depend on mined minerals (cobalt, tantalum, rare earths), enormous quantities of water and electricity, and a fragile global supply chain concentrated in a few places: **TSMC** in Taiwan manufactures most of the world's most advanced chips, using extreme ultraviolet lithography machines made only by the Dutch firm **ASML**. This concentration has made semiconductors a matter of geopolitics, explored in Chris Miller's *Chip War* (2022).

## Legacy and why it matters now

The cost of computation has fallen by a factor of many billions since the 1950s, a transformation without parallel in any other technology. That collapse made possible everything else in this subject, from the internet to deep learning, which was ultimately unlocked by cheap parallel hardware. Whether the next leap comes from new chip designs, specialised AI accelerators, **neuromorphic** chips modelled on the brain or quantum machines, the physical engine still sets the limits of what software can do.

## Threads

- [[industrial-revolution]] — The Jacquard loom and Hollerith's tabulators made programmable machinery a product of the industrial age.
- [[quantum-mechanics]] — Transistors depend on quantum mechanics of semiconductors, and quantum computers exploit it directly.
- [[scientific-revolution]] — Napier, Pascal and Leibniz built calculating machines to serve the mathematical demands of the Scientific Revolution.
- [[electromagnetism]] — Electronic computers run on the controlled flow of electrons, an application of electromagnetism.
- [[cosmology]] — Supercomputer simulations of galaxy formation and the cosmic web are now central tools in cosmology.
- [[compilers]] — Compilers translate human-readable code into the machine instructions that hardware executes.
- [[feminist-theory]] — Feminist historians have recovered the erased contributions of women who programmed the first computers.
