---
title: Chaos theory
summary: Simple deterministic systems can be wildly unpredictable — the 'butterfly effect'.
order: 9
---

**Chaos theory** is the branch of mathematics that studies **deterministic systems whose behaviour is nonetheless unpredictable in the long run**. "Deterministic" means there is no randomness in the rules: the present state fixes the future completely. "Chaotic" means that tiny differences in the starting state grow exponentially, so that any error in measurement — and every real measurement has some — eventually swamps the forecast. The everyday name for this is the **butterfly effect**. Chaos theory sits within the wider field of **dynamical systems**, which asks how things that change according to a rule (a planet, a pendulum, a population, a fluid) behave over time.

The discovery overturned a picture of nature that had dominated since [[newtonian-mechanics]]. The French mathematician **Pierre-Simon Laplace** imagined, in 1814, an intellect that knew every position and force in the universe and could therefore compute the whole future. Chaos shows that even a perfect set of laws gives no such power in practice: a system can be fully lawful and still beyond prediction.

## Who and when

- **Henri Poincaré** (1854–1912) found the first chaotic behaviour while studying the **three-body problem** for a prize offered by King Oscar II of Sweden and Norway (awarded 1889; corrected memoir 1890). See [[poincare]].
- **Jacques Hadamard** (1898) showed that paths on certain curved surfaces diverge from one another; **George David Birkhoff** extended Poincaré's methods in the 1910s–30s.
- **Andrey Kolmogorov** (1954), **Vladimir Arnold** and **Jürgen Moser** (early 1960s) proved the **KAM theorem**, explaining which orderly motions survive when a system is disturbed — and so where chaos can creep in.
- **Yoshisuke Ueda** at Kyoto University saw chaotic oscillations in an electrical circuit on an analogue computer in 1961, though his result was slow to be recognised.
- **Edward Lorenz** at MIT found sensitive dependence in a simplified weather model in 1961 and published *Deterministic Nonperiodic Flow* in 1963 — the founding paper of the modern subject. See [[lorenz]].
- **Stephen Smale** (1960s) described the **horseshoe map**, a clean geometric picture of how stretching and folding create chaos.
- **Oleksandr Sharkovsky** (1964) proved a theorem about the periods of one-dimensional maps; **Tien-Yien Li** and **James Yorke** (1975) reached a related result and gave the field its name in *Period Three Implies Chaos*.
- **Robert May** (1976) showed that the simple **logistic map** from population biology contains chaos; **Mitchell Feigenbaum** (1975–78) found universal constants in the route to it. See [[logistic-map]].
- **David Ruelle** and **Floris Takens** (1971) proposed that turbulence involves a **strange attractor**.
- **Benoît Mandelbrot** coined the word **fractal** in 1975, giving chaos its geometry. See [[fractals]].

James Gleick's bestseller *Chaos: Making a New Science* (1987) brought the story to the public.

## The core idea

Three ingredients together make a system chaotic:

1. **Determinism** — the rule has no random element.
2. **Sensitive dependence on initial conditions** — two starting points that differ by a hair separate exponentially fast. The rate is measured by the **Lyapunov exponent** (after the Russian mathematician **Aleksandr Lyapunov**, who studied stability in 1892). A positive exponent signals chaos.
3. **Mixing within bounds** — the motion does not simply fly off to infinity; it stays inside a bounded region and keeps folding back on itself, visiting every part of that region.

The image mathematicians use is **stretching and folding**, like a baker kneading dough. Two nearby raisins are pulled apart by each stretch, but the fold keeps the dough the same size. After a few dozen kneadings, the raisins' positions bear no visible relation to where they started, even though each step was perfectly mechanical.

Crucially, chaos requires **nonlinearity**. In a **linear** system, effects are proportional to causes and solutions can be added together; such systems can be solved and predicted. Most real systems — fluids, populations, hearts, economies — are nonlinear, which is why chaos turned out to be everywhere once people knew how to look.

## How it works

Dynamical systems come in two forms. **Continuous** systems are described by **differential equations** (the Lorenz equations, the equations of planetary motion). **Discrete** systems, or **maps**, jump from one state to the next by a rule (the logistic map). In either case, the state of the system is a point in **phase space** — an abstract space with one axis per variable — and its history traces a path called a **trajectory** or **orbit**.

Long-run behaviour settles onto an **attractor**. A damped pendulum's attractor is a single point (rest). A heartbeat or a clock settles onto a **limit cycle**, a closed loop. A chaotic system settles onto a **strange attractor**: a set with infinitely fine, fractal structure on which trajectories wander forever without repeating. The Lorenz attractor, shaped like a pair of butterfly wings, is the most famous example.

Many systems become chaotic as a control parameter is turned up — the flow rate of a tap, the growth rate of a population, the heat under a pan of fluid. The qualitative changes along the way are called **bifurcations**. A common pattern is the **period-doubling cascade**: a steady state gives way to a cycle of two, then four, then eight, faster and faster, until chaos begins. Feigenbaum showed that the spacing of these doublings follows the same constant across completely different systems — a property called **universality**.

## Key examples

- **The weather.** Lorenz's work implies a practical limit to deterministic forecasts of roughly two weeks. Since the 1990s, national weather centres such as the European Centre for Medium-Range Weather Forecasts have used **ensemble forecasting**: running a model many times from slightly altered starting points and reporting the spread as a probability.
- **The double pendulum.** A pendulum hanging from another pendulum is the classic desktop demonstration: release it twice from what looks like the same position and the motions soon diverge completely.
- **The solar system.** Gerald Sussman and Jack Wisdom (1988) found Pluto's orbit to be chaotic, and Jacques Laskar (1989) showed the inner planets' orbits are chaotic over many millions of years. Saturn's moon **Hyperion** tumbles chaotically.
- **Biology and medicine.** Population cycles in insects and animals, some heart arrhythmias and patterns of neural firing have been analysed with chaos theory. Laboratory flour-beetle populations were shown in the 1990s to follow predicted chaotic dynamics.
- **Fluids and physics.** Dripping taps, convection in heated fluids (Albert Libchaber's experiments around 1980 confirmed Feigenbaum's constants) and simple electronic circuits such as **Chua's circuit** all show chaos.

## Key terms

- **Dynamical system** — a rule describing how a state changes over time.
- **Phase space** — the space of all possible states; each point is one complete description of the system.
- **Sensitive dependence** — exponential growth of small differences in starting conditions.
- **Lyapunov exponent** — the average rate at which nearby trajectories separate; positive means chaos.
- **Attractor** — the set a system settles onto in the long run.
- **Strange attractor** — a fractal attractor on which motion is chaotic.
- **Bifurcation** — a sudden qualitative change in behaviour as a parameter crosses a threshold.
- **Period doubling** — a bifurcation in which a cycle's length doubles.
- **Ergodicity** — the property of a trajectory eventually exploring all of an accessible region.
- **Fractal** — a shape with detail at every scale and, often, a non-integer dimension.

## Criticisms and debates

Chaos theory was oversold in the 1980s and early 1990s, when it was claimed as a "third revolution" in physics alongside relativity and quantum mechanics and applied loosely to stock markets, management and literary theory. Many claims that real data were "chaotic" rested on short, noisy data sets, and methods for detecting chaos (such as estimating attractor dimension) proved easy to misuse. Distinguishing true low-dimensional chaos from ordinary noise remains hard outside the laboratory.

There is also a philosophical debate about what chaos means for **determinism**. Some argue that unpredictability in principle — not just in practice — makes the distinction between deterministic and random systems empty; others insist the laws remain exactly as deterministic as Newton's. Chaos sits uneasily with [[quantum-mechanics]] mechanics too: quantum systems evolve linearly, so the study of how classical chaos emerges from them ("quantum chaos") is an active and unsettled field.

Finally, the "butterfly effect" is often misread. Lorenz did not claim that a butterfly causes tornadoes, only that tiny influences make the details of future weather unknowable.

## Legacy and why it matters now

Chaos theory changed what scientists mean by "explaining" something. Instead of predicting exact future states, they now often predict **statistics**, **shapes of attractors** and **routes to chaos**, and they report forecasts as probabilities. It supplied tools now standard across physics, engineering, climate science, ecology, neuroscience and cardiology, and it inspired the wider study of **complex systems** and **emergence**. Computer graphics of fractals reshaped visual culture. Above all, chaos taught that simplicity of rules does not guarantee simplicity of behaviour — a lesson that runs through the rest of this book, from the [[algebra|algebra]] of symmetry to the unpredictability of history.

## Threads

- [[newtonian-mechanics]] — Chaos showed that Newton's perfectly determined laws can still be impossible to predict.
- [[ecology]] — Population models in ecology were among the first places chaos was found (Robert May).
- [[thermodynamics]] — Chaotic mixing helps explain how reversible mechanical laws give rise to the one-way, statistical behaviour described by thermodynamics.
- [[quantum-mechanics]] — Quantum mechanics is linear, so how classical chaos emerges from quantum systems ("quantum chaos") remains an open question.
- [[philosophy-of-science]] — Chaos forced philosophers of science to separate determinism from predictability and to rethink what a successful scientific prediction is.
- [[cybernetics]] — Both study feedback in nonlinear systems; chaos showed that feedback can produce disorder as well as control.
- [[taoism]] — The Daoist *hundun*, primordial undifferentiated chaos, is an ancient image of order arising from formlessness that writers on chaos theory often invoke.
- [[algebra]] — Chaos theory studies what happens when equations are nonlinear and cannot be solved in closed form — the limit algebra's search for formulas ran into.
- [[film]] — *Jurassic Park*'s mathematician Ian Malcolm brought chaos theory and the butterfly effect to mass audiences.
