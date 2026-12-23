---
title: Design and systems engineering
summary: How engineers turn a vague need into a working product, and how they manage machines too large for any one mind.
order: 8
---

Science asks how the world is; engineering asks how it could be made. At the heart of the discipline is **design**: the activity of deciding, before anything is built, what to build and how. A bridge, a vaccine fridge, a phone or a rocket begins as a need that is often vague and contradictory, and ends as drawings, specifications and code precise enough for others to make it. How that happens — whether it can be described, taught and improved — has been studied seriously since the mid-20th century. Alongside it grew **systems engineering**, the discipline of designing very large, complex things such as missiles, spacecraft, power networks and airliners, where thousands of people and millions of parts must work together.

## Who and when

### Before "design methods"

For most of history design was carried in craft tradition, master to apprentice. The Roman writer **Vitruvius** gave builders a famous triad in *De architectura* (1st century BCE): works should be durable, useful and beautiful. Renaissance engineers such as **Leonardo da Vinci** and **Francesco di Giorgio Martini** produced notebooks of machines, and the 18th and 19th centuries professionalised design through **engineering drawing**, especially **Gaspard Monge**'s *descriptive geometry* (taught at the École Polytechnique in Paris from 1794), which let three-dimensional objects be specified exactly on paper. In German universities, **Franz Reuleaux**'s *Kinematics of Machinery* (1875) tried to reduce machines to a grammar of elementary pairs and mechanisms.

### The design methods movement

The idea that design itself could be studied scientifically took off after the Second World War, inspired by operations research, cybernetics and computing. The **Conference on Design Methods** held in London in 1962 launched a movement; **J. Christopher Jones**'s *Design Methods* (1970) catalogued dozens of techniques. In the United States, **Morris Asimow**'s *Introduction to Design* (1962) described design as a sequence of phases moving from feasibility to detailed design. In 1969 the economist and computer scientist **Herbert Simon** published *The Sciences of the Artificial*, arguing that design — devising courses of action to change existing situations into preferred ones — is the common core of engineering, medicine, law, business and architecture, and deserves to be a science in its own right.

The movement soon met its own limits. In 1973 the planners **Horst Rittel** and **Melvin Webber** described **wicked problems** — problems with no definitive formulation, no stopping rule and no right answer, only better or worse ones — and argued that many design and policy problems are like this. **Donald Schön**'s *The Reflective Practitioner* (1983) showed designers thinking through a "conversation" with sketches and models rather than following algorithms, and **Nigel Cross** wrote of "designerly ways of knowing" distinct from science and the humanities.

### Systematic design in Germany and Japan

German engineering schools developed the most thorough step-by-step method. **Gerhard Pahl** and **Wolfgang Beitz**'s *Konstruktionslehre* (1977; English *Engineering Design*, 1984) divided design into **task clarification**, **conceptual design**, **embodiment design** and **detail design**, and the professional body VDI codified a similar process in its guideline **VDI 2221**. Japan contributed **Quality Function Deployment** (developed by **Yoji Akao** from the late 1960s, with the "house of quality" matrix associated with Mitsubishi's Kobe shipyard), which ties every engineering decision back to what customers want, and **Genichi Taguchi**'s **robust design**, which makes products insensitive to variation in manufacture and use. In the Soviet Union, **Genrich Altshuller** built **TRIZ**, a theory of inventive problem-solving drawn from patents (see [[triz]]).

### Systems engineering

**Systems engineering** emerged in the 1940s and 1950s at Bell Telephone Laboratories, in military projects such as the Atlas intercontinental ballistic missile (managed by the Ramo-Wooldridge Corporation from 1954), and above all in the **Apollo** programme. Its tools — requirements documents, interface control, configuration management, design reviews, verification matrices — were written into standards such as the US military's **MIL-STD-499** (1969), and the **International Council on Systems Engineering** (INCOSE) was founded in 1990. The **V-model** (see [[systems-engineering]]) is its best-known picture.

## The core idea

Engineering design is the art of reaching a **good enough** solution to an **underdetermined** problem under **constraints**. Underdetermined, because many different designs could meet the same need; constraints, because every design is limited by physics, cost, time, safety, law, materials and the skills of those who will make and use it. There is rarely a single best answer, only **trade-offs** (see [[trade-offs]]).

The philosopher-engineer **Billy Vaughn Koen** defined the engineering method as using **heuristics** — rules of thumb that are fallible but useful — to cause the best change in a poorly understood situation within the available resources. Factors of safety, "keep it simple", standard safety margins, and "test as you fly" are all heuristics. Engineers act before the science is complete, and design is how they do it responsibly.

## How it works

The many models of the design process share a common shape (see [[design-process]]):

1. **Define the problem** — clarify the need, the users and the constraints; write **requirements** that can be checked.
2. **Generate concepts** — brainstorm, sketch, use morphological charts or TRIZ to produce many alternatives. **Divergent** thinking.
3. **Evaluate and select** — compare concepts against criteria, often in a **Pugh matrix** or weighted decision table. **Convergent** thinking.
4. **Embody and detail** — choose materials, size parts, calculate stresses, design for manufacture and assembly, produce drawings and models.
5. **Prototype and test** — build, measure, break, learn.
6. **Iterate** — loop back whenever testing reveals something the earlier stages missed.

In large systems, this happens at many levels at once: the aircraft, its wing, the wing's flap system, the flap's actuator, the actuator's software. Systems engineering keeps those levels consistent, managing **interfaces** between subsystems — the place where most failures of large projects begin.

## Key terms

- **Requirement** — a verifiable statement of what the design must do or be.
- **Specification** — the documented set of requirements and design details for making a product.
- **Concept design** — the early stage of choosing a working principle and overall layout.
- **Embodiment and detail design** — turning a concept into dimensioned, manufacturable parts.
- **Trade-off** — giving up some of one desirable property to gain another.
- **Heuristic** — a fallible rule of thumb used to make progress without complete knowledge.
- **Wicked problem** — Rittel and Webber's term for a problem with no definitive formulation or final solution.
- **Interface** — the boundary where subsystems connect, physically, electrically or in data.
- **Verification / validation** — checking that the product meets its specification (built it right) and that it meets the real need (built the right thing).
- **Design for manufacture and assembly (DFMA)** — designing parts to be cheap and easy to make and put together, developed notably by **Geoffrey Boothroyd** and **Peter Dewhurst**.

## Criticisms and debates

The biggest debate is whether design can be methodised at all. By the early 1970s some founders of the design methods movement, including Christopher Alexander and Jones himself, publicly distanced themselves from rigid methods, which they felt had become bureaucratic. Practising engineers often say that formal processes describe how designs are documented more than how they are actually conceived.

A second debate concerns **waterfall versus iterative** development. Heavy sequential processes, with requirements frozen early, suit rockets and nuclear plants but struggled with software, where the **Agile Manifesto** (2001) argued for short cycles and constant feedback from users. Systems engineering has since tried to absorb these ideas.

A third concerns whose needs design serves. "Design thinking", popularised by the firm IDEO and Stanford's d.school in the 2000s, put **human-centred** empathy at the start, though critics say it often became a workshop formula. Disability advocates, Indigenous communities and researchers in **participatory design** (strong in Scandinavia from the 1970s) argue that people affected by a design should help make it, not merely be studied.

## Legacy and why it matters now

Everything engineered that works well — a medical device that nurses can use at 3 a.m., a satellite that operates for twenty years unvisited — reflects good design and careful systems engineering; many famous failures reflect lapses in both (see [[engineering-failure]]). Today design is being transformed by computing: **computer-aided design** (CAD) since the 1960s, **finite element analysis**, **digital twins**, **generative design** and **topology optimisation** algorithms that propose shapes no human would draw, and [[artificial-intelligence]] tools that draft code and layouts. The old questions remain: who defines the problem, which trade-offs are acceptable, and who answers for the result.

## Threads

- [[four-causes]] — Design is the art of the final cause: every engineered object begins with a purpose that shapes its material, form and making.
- [[behavioural-economics]] — Herbert Simon's bounded rationality and satisficing came from the same thinking as his science of design.
- [[natural-theology]] — Paley's watchmaker argument read design in nature; engineers and biologists still argue about what "design" without a designer means.
- [[control-and-feedback]] — Control design is a model case of engineering trade-offs: speed against stability, performance against robustness.
- [[mass-production]] — Design for manufacture grew from the demands of interchangeable parts and the assembly line.
- [[art]] — Engineering design and the arts share sketching, iteration and judgement of form, and meet in industrial design.
- [[algorithms]] — Optimisation algorithms now generate and refine designs, from aircraft brackets to chip layouts.
