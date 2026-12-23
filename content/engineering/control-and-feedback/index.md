---
title: Control and feedback
summary: How machines measure their own behaviour and correct it, from water clocks and steam governors to autopilots and spacecraft.
order: 7
---

**Control engineering** is the study of how to make a system behave the way we want, automatically, even when the world pushes it around. A thermostat holding a room at 21 °C, cruise control holding a car at 100 km/h, an autopilot holding an aircraft level in turbulence, a chemical plant holding a reactor at the right pressure, the power grid holding its frequency at 50 hertz: all of them work by the same trick. They **measure** what is actually happening, **compare** it with what should be happening, and **act** on the difference. That loop of measure, compare and correct is called **feedback**, and it is one of the few ideas in engineering that turned out to be just as important in biology, economics and the science of the mind.

## Who and when

### Ancient and medieval regulators

The oldest known feedback device is the water clock of **Ktesibios of Alexandria** in the 3rd century BCE. A clock that measures time by water dripping into a tank only works if the drip rate is constant, which needs a constant water level in the supply vessel. Ktesibios used a **float valve**: as the level rose the float rose and closed the inlet; as it fell the float dropped and opened it. The device sensed its own error and corrected it with no human in the loop. **Philo of Byzantium** and **Hero of Alexandria** described similar float regulators.

The idea was developed much further in the Islamic world. The **Banū Mūsā** brothers of 9th-century Baghdad described dozens of self-regulating fountains, lamps and vessels in their *Kitāb al-Ḥiyal* (*Book of Ingenious Devices*), and **Ismail al-Jazari**, working for the Artuqid court at Diyarbakır, set out float-controlled water clocks and automata in his treatise of 1206 (see [[al-jazari]]). In early 17th-century Europe the Dutch inventor **Cornelis Drebbel** built an incubator and furnace that regulated its own temperature, an early thermostat.

### The governor and the birth of a theory

The device that made control a science was the **centrifugal governor**. Millers had used spinning weights to adjust the gap between millstones; in 1788 **James Watt** and **Matthew Boulton** adapted the idea to the steam engine (see [[heat-engine]]). Two heavy balls swing outwards as the engine speeds up; through a linkage they close the throttle valve, and as the engine slows they fall and open it again. Tens of thousands of governors were built in the 19th century, and engineers noticed something troubling: some engines **hunted**, surging faster and slower in a steady oscillation instead of settling.

In 1868 the physicist **James Clerk Maxwell** published *On Governors* in the *Proceedings of the Royal Society*, the founding paper of control theory. He wrote the engine and governor as a set of differential equations, linearised them about the running speed, and showed that stability depended on the roots of a characteristic polynomial: if any root had a positive real part, the oscillation would grow. **Edward Routh** turned this into a practical test in his Adams Prize essay of 1877, and **Adolf Hurwitz** found an equivalent criterion independently in 1895. In Russia, **Aleksandr Lyapunov**'s 1892 thesis gave a far more general definition of stability for nonlinear systems, which became central to control theory in the 20th century.

### Ships, telephones and the classical era

Twentieth-century control came from three directions at once. **Elmer Sperry** built gyrocompasses and ship autopilots in the 1910s. **Nicolas Minorsky**, studying how helmsmen steered US Navy ships, published in 1922 the first analysis of what we now call the **PID controller** (see [[pid-controller]]). And at Bell Telephone Laboratories, **Harold Black** solved the problem of distortion in long-distance telephone amplifiers. In 1927, on the Lackawanna ferry to work, he sketched the **negative feedback amplifier**: feed a fraction of the output back, inverted, to the input, sacrificing raw gain in exchange for an amplifier that was precise, linear and insensitive to the drift of its valves. His patent took nearly a decade to be granted because the idea seemed so paradoxical.

Black's amplifiers sometimes burst into oscillation, and his colleagues built the mathematics to tame them. **Harry Nyquist**'s *Regeneration Theory* (1932) gave a graphical stability test using measured frequency response, and **Hendrik Bode** developed gain and phase margins and the famous Bode plots, collected in his 1945 book *Network Analysis and Feedback Amplifier Design* (see [[stability]]). The Second World War — gun directors, radar tracking and anti-aircraft fire control at MIT's Radiation Laboratory and elsewhere — fused these strands into **classical control theory**, the frequency-domain toolkit still taught to every engineering undergraduate.

### Cybernetics and the modern era

In 1948 the mathematician **Norbert Wiener**, who had worked on anti-aircraft prediction, published *Cybernetics: Or Control and Communication in the Animal and the Machine*, arguing that feedback explained purposeful behaviour in animals and machines alike (see [[cybernetics]]). After the war, the space race drove a second revolution. **Lev Pontryagin**'s maximum principle (1956) and **Richard Bellman**'s dynamic programming gave methods for **optimal control** — the cheapest or fastest way to steer a system — and **Rudolf Kálmán** reformulated the whole subject in **state space**, culminating in the **Kalman filter** of 1960, which guided Apollo to the Moon (see [[kalman-filter]]). Since the 1970s digital computers have run controllers in software: **model predictive control** in oil refineries, anti-lock brakes, and **fly-by-wire** aircraft such as the Airbus A320 (1987), where the pilot's stick sends requests to computers rather than cables to control surfaces.

## The core idea

Every control system has the same anatomy. There is a **plant** (the thing being controlled — an engine, a room, a rocket), a **sensor** that measures its output, a **reference** or **set point** saying what the output should be, a **controller** that computes an action from the **error** between the two, and an **actuator** that applies that action — a valve, motor or heater.

An **open-loop** system acts without looking: a toaster on a timer, a washing machine on a fixed cycle. It works only if the world is predictable. A **closed-loop** system measures and corrects, so it copes with **disturbances** (a door opening, a gust of wind) and with **uncertainty** in the plant itself (worn parts, a heavier car). This is the deep reason feedback matters: it lets you build precise systems out of imprecise components. Black's amplifier was accurate precisely because its accuracy depended on a cheap, stable resistor network in the feedback path rather than on unreliable valves.

But feedback has a price. Every real system has **delay** and **lag**, so the controller is always acting on slightly stale information. Push too hard and it overcorrects, then overcorrects the other way, and the loop oscillates or runs away. The whole art of control is balancing **performance** (fast, accurate response) against **stability** and **robustness** (staying well behaved when the model is wrong). See [[negative-and-positive-feedback]].

## How engineers do it

1. **Model the plant.** Write differential equations from physics — Newton's laws ([[newtonian-mechanics]]) for a vehicle, circuit laws for a motor ([[electromagnetism]]) — or identify a model from measured data.
2. **Transform it.** Classical control uses the **Laplace transform** to turn differential equations into algebraic **transfer functions**, and analyses the system's response to sinusoids at each frequency. Modern control writes the system as **state-space** matrices.
3. **Design a controller** to meet specifications: rise time, overshoot, settling time, steady-state error, gain and phase margins.
4. **Simulate, then test** on hardware, tuning gains in the field.
5. **Implement digitally**, sampling sensors many times a second and computing the control law in software.

## Key terms

- **Set point / reference** — the desired value of the output.
- **Error** — the difference between set point and measured output.
- **Negative feedback** — feeding the output back so as to oppose deviations; stabilising.
- **Positive feedback** — feedback that reinforces deviations; produces runaway growth or switching.
- **Transfer function** — the ratio of output to input in the Laplace domain, characterising a linear system.
- **Stability** — the property that disturbances die away rather than grow.
- **Overshoot** — how far the output passes the set point before settling.
- **Robustness** — continued good performance despite model errors and component variation.
- **Controllability / observability** — Kálmán's conditions for whether every state can be steered, and inferred from the outputs.
- **Hunting** — sustained oscillation of a poorly tuned regulator.

## Criticisms and debates

Control theory has had internal arguments as sharp as any in engineering. In the 1960s **modern** state-space and optimal methods promised to replace the old frequency-domain rules of thumb; by the late 1970s it was clear that some "optimal" controllers had dangerously poor robustness margins, and the field swung back towards **robust control** (H-infinity methods from the early 1980s, associated with **George Zames** and others), which explicitly designs for a model that is known to be wrong.

There are also limits that no cleverness can remove. Bode showed that pushing sensitivity to disturbances down at some frequencies necessarily pushes it up at others — the so-called **waterbed effect**. Systems with long delays or **non-minimum-phase** behaviour (an aircraft that briefly drops before climbing when the elevator is raised) can never be controlled as fast as one would like.

More broadly, critics of **cybernetics** argued that its enthusiasts stretched the feedback metaphor to societies, economies and minds where the "set point" is contested and the loops are political. Automation also raises human questions: when an autopilot handles everything, pilots' manual skills fade, and accidents such as the loss of Air France 447 in 2009 prompted debate about how humans and automatic controllers should share authority.

## Legacy and why it matters now

Control engineering is mostly invisible. A modern car runs dozens of feedback loops for fuel injection, braking and stability; a phone stabilises its camera image; a hard drive holds its head over a track a few nanometres wide; power grids balance supply and demand second by second (see [[power-grid]]); insulin pumps adjust doses from glucose sensors. Robotics, drones and self-driving cars are, at bottom, control problems married to perception, and **reinforcement learning** in [[artificial-intelligence]] is a close cousin of optimal control. Feedback also became a way of seeing the world: physiologists describe **homeostasis** as biological control, economists built hydraulic and mathematical models of the economy as feedback systems, and climate scientists talk of feedback loops in the Earth system. Few engineering ideas have travelled so far.

## Threads

- [[cybernetics]] — Wiener's cybernetics took feedback from gun directors and governors and made it a general science of purposeful systems.
- [[heat-engine]] — The steam engine's centrifugal governor was the device whose hunting oscillations forced Maxwell to found control theory.
- [[calculus]] — Control theory is applied differential equations: Maxwell's stability analysis and every transfer function rest on calculus.
- [[biology]] — Living bodies regulate temperature, blood sugar and chemistry by negative feedback, the biological mirror of control engineering.
- [[artificial-intelligence]] — Reinforcement learning and robot control grew from optimal control, and modern AI systems still sit inside feedback loops with the world.
- [[electrical-engineering]] — Black's feedback amplifier made telephone electronics reliable and showed electronics and control were one subject.
- [[keynesian-economics]] — Bill Phillips's 1949 hydraulic MONIAC machine modelled the Keynesian economy as flows and feedback loops, and later economists borrowed control theory for policy.
