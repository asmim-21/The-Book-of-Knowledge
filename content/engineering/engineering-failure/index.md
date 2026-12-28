---
title: Failure, safety and risk
summary: How engineers learn from collapses, crashes and disasters, and the methods and ethics they built to stop them happening again.
order: 9
---

Every engineered thing is a prediction: that this beam will carry that load, that this valve will close when asked, that this aircraft will survive twenty thousand flights. **Failure** is what happens when the prediction is wrong. Engineering has always advanced through its failures as much as its triumphs — the American civil engineer and historian **Henry Petroski** made this the theme of *To Engineer Is Human: The Role of Failure in Successful Design* (1985), arguing that a failure teaches more than a success because it exposes the assumption that was false. The study of failure has grown into a whole discipline: **reliability engineering**, **safety engineering**, **risk analysis** and **forensic engineering**, plus a body of professional ethics built largely on the memory of the dead.

## Who and when

Failure is as old as building. The Code of Hammurabi (Babylon, c. 1750 BCE) already punished a builder whose house collapsed and killed its owner. But the modern study of failure begins with the Industrial Revolution, when iron, steam and railways created machines that could kill hundreds at once.

- **The Tay Bridge (Scotland, 28 December 1879).** Thomas Bouch's long wrought- and cast-iron bridge over the Firth of Tay blew down in a winter gale while a train was crossing; everyone aboard died. The inquiry found that wind loading had been badly underestimated and that the cast-iron columns were poorly made and maintained. Britain adopted much more conservative wind-load rules, visible in the massive Forth Bridge (1890).
- **Railway axles and fatigue.** In the 1850s–60s the German engineer **August Wöhler** tested railway axles that were snapping under loads they should easily have carried, and discovered **metal fatigue** — see [[metal-fatigue]].
- **The Quebec Bridge (Canada, 29 August 1907).** The cantilever bridge over the St Lawrence collapsed during construction, killing 75 workers, many of them Mohawk ironworkers from Kahnawake. The span had grown heavier than its compression members could bear, and warnings from the site went unheeded. The disaster helped inspire Canada's engineering ring ceremony — see [[engineering-ethics]].
- **The twentieth century** added new kinds of failure: brittle fracture in welded Liberty ships during the Second World War; the **de Havilland Comet** jet airliner crashes of 1954; the **Tacoma Narrows** bridge oscillating itself to pieces in 1940 (see [[resonance]]); the walkway collapse at the **Hyatt Regency** hotel in Kansas City (1981, 114 dead); the nuclear accidents at **Three Mile Island** (1979), **Chernobyl** (1986) and **Fukushima Daiichi** (2011); the space shuttles **Challenger** (1986) and **Columbia** (2003); and the two **Boeing 737 MAX** crashes of 2018 and 2019, in which an automated flight-control system acting on a single faulty sensor contributed to the loss of 346 lives.

## The core idea

Engineering safety rests on a few linked ideas.

**Uncertainty is unavoidable.** Loads vary, materials contain flaws, workmanship is imperfect, and people make mistakes. Engineers therefore design with margins. The oldest is the **factor of safety**: the ratio of the load that would cause failure to the load the structure is expected to carry. A factor of 2 means a part is made twice as strong as it needs to be. Modern codes replace a single factor with **limit state design**, applying separate partial factors to loads (made larger) and to material strengths (made smaller).

**Risk is probability times consequence.** A rare failure with catastrophic consequences can be more dangerous than a frequent minor one. **Probabilistic risk assessment (PRA)**, pioneered for nuclear power in the US *Reactor Safety Study* (WASH-1400, 1975, led by Norman Rasmussen), combines the probabilities of component failures to estimate how often an accident sequence might occur.

**Failure has a structure.** A disaster is rarely one broken part. It is a chain — a design flaw, a manufacturing defect, a missed inspection, a decision under schedule pressure — and safety engineering tries to map and break these chains in advance, with tools such as **FMEA** and **fault tree analysis** ([[fmea]]).

**Organisations fail as well as machines.** After Challenger, the sociologist **Diane Vaughan** showed that NASA's culture had gradually accepted warning signs as normal; after Three Mile Island, **Charles Perrow** argued that some technologies make accidents almost inevitable ([[normal-accidents]], [[challenger-disaster]]).

## How it works

### Designing for failure

Engineers distinguish several strategies:

- **Fail-safe** design: when something breaks, the system defaults to a safe state. The classic example is the Westinghouse railway air brake (1869 onwards, with the automatic version in the 1870s): brakes are held *off* by air pressure, so if the line ruptures, the train stops.
- **Safe-life** design: a part is retired before it is expected to fail, based on tested lifetimes — common for aircraft components.
- **Damage tolerance**: assume cracks exist, size the structure so they can be found by inspection before they grow critical.
- **Redundancy**: duplicate critical elements so one failure is survivable (twin engines, multiple hydraulic systems, triple-redundant computers). Redundancy only works if failures are independent; a shared cause — the same software bug, the same fire — can defeat every copy, which engineers call **common-mode failure**.
- **Defence in depth**: layered barriers, central to nuclear safety.

### Investigating failure

**Forensic engineering** reconstructs what happened from wreckage, data and testimony. National bodies institutionalised this: the US **National Transportation Safety Board** (1967), Britain's Air Accidents Investigation Branch, and the **Australian Transport Safety Bureau**. A key principle in aviation, set out in Annex 13 of the Chicago Convention, is that accident investigation seeks to prevent recurrence, not to apportion blame — a separation that encourages honest reporting.

### Learning from failure

Codes and standards are, in large part, written records of past disasters. The rules for wind load, fatigue, fire escape, pressure vessels (the ASME Boiler Code, first issued 1914–15 after deadly boiler explosions) and earthquake design each trace back to specific losses.

## Key terms

- **Factor of safety** — ratio of failure load to working load.
- **Limit state design** — checking a structure against defined failure conditions (collapse, excessive deflection) using partial safety factors.
- **Reliability** — the probability that a component performs its function for a stated time under stated conditions.
- **MTBF** — mean time between failures, a basic reliability measure.
- **Bathtub curve** — the typical failure-rate pattern: high early ("infant mortality"), low in mid-life, rising again with wear-out.
- **Common-mode failure** — one cause that disables several supposedly independent safeguards.
- **Fail-safe / safe-life / damage tolerance** — three philosophies of living with failure.
- **ALARP** — "as low as reasonably practicable", the British legal test for acceptable risk, which weighs risk reduction against its cost.
- **Root cause analysis** — tracing a failure back through its chain of causes.
- **Normalisation of deviance** — the slow acceptance of anomalies as normal.

## Key examples

- **The Hyatt Regency walkway (1981).** A design change during construction doubled the load on the connections holding the upper walkway; nobody re-checked it properly. The engineers of record lost their licences, making it a landmark case in professional responsibility.
- **The Citicorp Center (New York, 1978).** Structural engineer **William LeMessurier** learned — prompted by a question from an engineering student — that his skyscraper was vulnerable to winds striking its corners and that bolted joints had been substituted for welds. He alerted the owners and the building was quietly reinforced before a hurricane season. It is now taught as an example of an engineer owning his mistake.
- **Fukushima Daiichi (2011).** The plant survived the earthquake but the tsunami flooded the backup diesel generators, a textbook common-mode failure that disabled cooling in three reactors.

## Criticisms and debates

- **How safe is safe enough?** Risk analysis puts numbers on life, and critics argue this disguises moral choices as technical ones. Defenders reply that every design implicitly trades risk against cost; making the trade explicit is more honest. The debate connects to the ethics of [[utilitarianism|utilitarian]] calculation.
- **Can probabilities be trusted?** Small probabilities for rare events are hard to verify; Richard Feynman found NASA managers quoting failure odds far rosier than their own engineers believed.
- **Human error or system design?** Older investigations often ended at "pilot error". Modern safety science (James Reason, Sidney Dekker, Nancy Leveson) argues that blaming the operator at the sharp end hides the design and management decisions that set the trap.
- **Automation.** Automation removes many errors but creates new ones — operators lose skill and situational awareness, and complex software can fail in ways nobody foresaw, as the 737 MAX showed.

## Legacy and why it matters now

Aviation is the great success story: commercial flying has become dramatically safer over the decades through incident reporting, checklists, crew resource management and blame-free investigation. Medicine has borrowed these tools heavily, as have nuclear power, chemical processing and railways. Today the same questions face software, autonomous vehicles and artificial intelligence: how to anticipate failures in systems too complex to test exhaustively, and who answers when they happen. Failure remains engineering's most honest teacher.

## Threads

- [[structural-engineering]] — Structural theory is tested to destruction by real collapses; Tay, Quebec and Tacoma Narrows each rewrote the rules of structural design.
- [[design-engineering]] — Petroski's argument is that design is, at heart, the anticipation of failure; every design decision is a guess about how a thing might break.
- [[probability]] — Reliability engineering and probabilistic risk assessment are applied probability theory, combining small chances into estimates of disaster.
- [[cognitive-biases]] — Overconfidence, optimism and groupthink recur in accident reports, from launch decisions to bridge warnings ignored on site.
- [[philosophy-of-science]] — Like Popper's falsified theories, engineering failures are refutations: each disaster proves an assumption false and forces a better one.
- [[evidence-based-medicine]] — Medicine adopted aviation's safety tools, from checklists to Reason's Swiss cheese model, to reduce harm in hospitals.
- [[protestant-ethic]] — Weber's analysis of bureaucracy helps explain how rule-bound organisations can drift into accepting danger as routine.
- [[common-law]] — Bridge collapses and building disasters led to safety codes, regulation and the law of negligence.
