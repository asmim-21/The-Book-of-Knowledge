---
title: Systems engineering and the V-model
summary: The discipline of decomposing huge projects into parts, managing their interfaces, and proving the whole works.
order: 2
---

**Systems engineering** is engineering of the whole rather than the parts. When a project is too big for one person to hold in mind — a spacecraft, a metro network, a fighter jet — someone has to decide how it is divided into subsystems, what each must do, how they connect, and how anyone will know the finished assembly meets the original need.

## Origins

The term was in use at **Bell Telephone Laboratories** in the 1940s for planning the telephone network as one system. The Cold War made the discipline. The US Air Force's Atlas missile programme, managed by **Simon Ramo** and **Dean Wooldridge** from 1954, and the Navy's Polaris submarine missile under Admiral **William Raborn** (which popularised the **PERT** scheduling technique, 1958) showed that huge projects needed central technical integration. **Apollo** was the showcase: NASA's **George Mueller** introduced **all-up testing** in 1963, flying the complete Saturn V stack on its first flight instead of testing stage by stage, a bold systems decision that saved years.

## The V-model

The **V-model**, set out in forms such as **Kevin Forsberg** and **Harold Mooz**'s 1991 paper and Germany's government **V-Modell**, draws the life cycle as a letter V:

- **Down the left side**, the system is decomposed: user needs → system requirements → architecture → subsystem design → component design.
- **At the bottom**, components are built or coded.
- **Up the right side**, they are integrated and tested at each level, each test matched across the V to the design level it checks: component tests against component designs, integration tests against architecture, system **verification** against requirements, and finally **validation** against the user's real needs.

The shape makes **traceability** visible: every requirement should trace down to the parts that satisfy it and across to the test that proves it.

## Key practices

- **Requirements management** — writing, numbering and controlling requirements.
- **Interface control documents** — agreements between teams on exactly how subsystems meet.
- **Configuration management** — knowing which version of every part is in which build.
- **Trade studies** and **technical reviews** at milestones.
- **Model-based systems engineering**, using languages such as SysML instead of documents.

The loss of NASA's *Mars Climate Orbiter* in 1999, when one team's software produced thrust data in imperial pound-force seconds while another expected newton-seconds, is the classic lesson in why interfaces matter.

## Threads

- [[kalman-filter]] — Apollo's guidance system, built around Kalman filtering, was integrated under NASA's systems engineering regime.
- [[protestant-ethic]] — Systems engineering is engineering bureaucracy in Weber's sense: rule-bound documents and hierarchies that make vast projects manageable.
- [[cybernetics]] — Systems engineering and cybernetics grew up together in the 1940s and 1950s, sharing the idea of the system as a whole of interacting parts.
