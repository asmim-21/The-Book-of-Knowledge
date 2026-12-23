---
title: Programming & software
summary: How humans write instructions for machines — languages, paradigms, compilers, open source and the discipline of software engineering.
order: 9
---

**Programming** is the craft of writing instructions that a computer can execute; **software** is the result, and **software engineering** is the discipline of building large, reliable programs with teams of people over years. A computer by itself does nothing; everything it does — from landing a spacecraft to recommending a song — is the product of code written by people (and, increasingly, by AI). Programming sits at the meeting point of mathematics, language and engineering: a program is at once a precise logical object, a text written for other humans to read, and a machine with moving parts that can break.

## Who and when

**Ada Lovelace**'s 1843 table for computing Bernoulli numbers on Babbage's Analytical Engine is usually counted as the first published program. The first programmers of electronic computers in the 1940s worked directly in **machine code** — raw numbers — or by physically rewiring machines like ENIAC. Kathleen Booth, working with Andrew Booth in Britain, wrote one of the first **assembly languages** (c. 1947), replacing numeric codes with mnemonics.

The great leap was the **high-level language**, which lets programmers write in something closer to mathematics or English and leaves translation to a program called a **compiler** (see [[compilers]]). **Grace Hopper** built the A-0 system (1952) and led work on FLOW-MATIC, which shaped **COBOL** (1959), designed for business data processing. **John Backus**'s team at IBM delivered **FORTRAN** (1957) for scientific computing, proving that compiled code could be nearly as fast as hand-written machine code. **John McCarthy**'s **Lisp** (1958) brought recursion, garbage collection and code-as-data; an international committee produced **ALGOL 60**, whose block structure and formal grammar (described in **Backus–Naur form**) influenced nearly every later language.

The 1960s and 70s brought **Simula** (Ole-Johan Dahl and Kristen Nygaard, Norway, 1967), the first **object-oriented** language; **BASIC** (John Kemeny and Thomas Kurtz, Dartmouth, 1964), designed to let students program; **Pascal** (Niklaus Wirth, Switzerland, 1970); **C** (Dennis Ritchie, Bell Labs, 1972), written to build the **Unix** operating system with Ken Thompson; **Smalltalk** (Alan Kay's group at Xerox PARC, 1970s); and **Prolog** (Alain Colmerauer, Marseille, 1972). Later decades brought **C++** (Bjarne Stroustrup, 1985), **Python** (Guido van Rossum, the Netherlands, first released 1991), **Java** and **JavaScript** (both 1995), **Ruby** (Yukihiro Matsumoto, Japan, 1995), **Lua** (PUC-Rio, Brazil, 1993), and more recently **Rust** and **Go**, which aim at safety and simplicity.

## The core idea: abstraction

The central idea of programming is **abstraction**: hiding complex detail behind a simple interface so that it can be used without being understood. A **function** packages a computation under a name; a **data type** defines what values mean and what operations make sense; a **module** or **library** packages whole capabilities; an **operating system** hides hardware behind files and processes; an **API** (application programming interface) lets one program use another's services. Good programming is largely the art of choosing the right abstractions. The computer scientist **Edsger Dijkstra** said the purpose of abstraction is not to be vague but to create a new level at which one can be absolutely precise (a paraphrase of his well-known remark).

## How it works

- **Syntax and semantics** — every language has a grammar (what counts as a well-formed program) and a meaning (what the program does). Language grammars are often designed using the **Chomsky hierarchy** of formal languages.
- **Paradigms** — families of style: **imperative**, **object-oriented**, **functional**, **logic** and others (see [[programming-paradigms]]).
- **Types** — labels that tell the compiler what kind of value each thing is, catching errors before the program runs. **Static** typing (C, Java, Rust) checks before running; **dynamic** typing (Python, JavaScript) checks while running.
- **Memory management** — programs must allocate and free memory. Lisp introduced **garbage collection**; Rust's **ownership** system enforces memory safety at compile time.
- **Compilation and interpretation** — code is translated into machine instructions in advance (compiled) or executed by another program as it goes (interpreted), or a mix (just-in-time compilation).
- **Version control and collaboration** — tools such as **Git** (Linus Torvalds, 2005) record every change, letting thousands of people work on one codebase; platforms such as GitHub host hundreds of millions of repositories.
- **Testing and debugging** — finding and fixing errors (see [[software-reliability]]).

## Software engineering

At a NATO conference in Garmisch, Germany, in 1968, participants spoke of a "**software crisis**": projects were late, over budget and unreliable. The conference popularised the term **software engineering**, which **Margaret Hamilton**, who led the team writing the on-board flight software for the Apollo missions at MIT, had been using to win respect for the discipline. **Fred Brooks**'s *The Mythical Man-Month* (1975), drawn from IBM's OS/360 project, stated **Brooks's law**: adding people to a late software project makes it later. Methods evolved from the sequential "**waterfall**" model to **structured programming** (Dijkstra's 1968 letter "Go To Statement Considered Harmful"), **object-oriented design**, **agile** development (the 2001 Agile Manifesto) and **DevOps**, in which software is released continuously.

## Openness and culture

Programming has a strong culture of sharing, from early user groups swapping code for IBM machines to the **free software** movement founded by **Richard Stallman** (GNU, 1983) and the **open-source** movement that produced Linux, Python and most of the internet's infrastructure (see [[open-source-software]]). Programming culture has also been criticised for its lack of diversity: although many early programmers were women, the profession became heavily male from the 1960s onwards, a shift traced by historians such as Nathan Ensmenger.

Most programming languages use English keywords, a barrier for many learners. Experiments challenge this: the artist-programmer **Ramsey Nasser**'s **قلب** (*Qalb*, 2012) is a Lisp-like language written entirely in Arabic script, and there are languages with keywords in Chinese, Hindi, Tamil and other languages, while education projects such as **Scratch** (MIT, 2007) use visual blocks translated into dozens of languages.

## Key terms

- **Source code** — the human-readable text of a program.
- **Compiler / interpreter** — programs that translate or execute source code.
- **Variable, function, loop, conditional** — the basic building blocks of most programs.
- **Library / framework** — reusable code that other programs build on.
- **API** — a defined interface by which software components talk.
- **Bug** — an error causing incorrect behaviour.
- **Refactoring** — restructuring code without changing what it does.
- **Technical debt** — the future cost of shortcuts taken now (Ward Cunningham's metaphor, 1992).
- **Open source** — software whose source code anyone may read, modify and share.

## Criticisms and debates

Programmers argue endlessly about languages, types and styles, sometimes as tribal loyalties. A deeper debate concerns **reliability**: software failures have killed people (Therac-25), destroyed rockets (Ariane 5, 1996) and disrupted economies (the 2024 CrowdStrike update that crashed millions of Windows computers). **Formal verification**, which proves programs correct mathematically, has been used for aircraft software, operating-system kernels such as seL4 (developed in Australia) and cryptographic libraries, but remains costly. Another debate concerns **AI coding assistants**, which since GitHub Copilot (2021) and the rise of chat-based models now write a large share of new code at many companies, raising questions about quality, security, skills and the future of the profession.

## Legacy and why it matters now

Software runs banks, power grids, hospitals, cars and governments, and the venture capitalist Marc Andreessen's 2011 claim that "software is eating the world" has largely come true. Programming has also become a form of literacy, taught in schools worldwide. And as AI systems increasingly write code from natural-language instructions, the long arc of programming — from machine code to ever higher-level languages — may be reaching a stage where ordinary language itself becomes the programming language.

## Threads

- [[universal-grammar]] — Programming-language syntax is specified using formal grammars from the Chomsky hierarchy.
- [[symbolic-logic]] — Programs are formal logical objects, and type systems correspond to systems of logic.
- [[language]] — Programming languages have grammars, idioms and dialects, raising the question of how far they are languages at all.
- [[internet]] — The internet runs on open protocols and open-source software written by collaborating programmers.
- [[protestant-ethic]] — Large software projects face the classic problems of bureaucracy and the division of labour that Weber analysed.
- [[large-language-models]] — Language models now write a large share of new code, turning plain English into a kind of programming language.
