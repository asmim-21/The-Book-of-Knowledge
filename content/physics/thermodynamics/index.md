---
title: Thermodynamics & entropy
summary: Energy is conserved, and disorder (entropy) always tends to increase.
order: 2
---

Thermodynamics is the physics of **heat, work, temperature and energy**. It began as a practical science of steam engines in the early nineteenth century and became one of the most general theories in all of science: its laws apply to engines and refrigerators, chemical reactions, living cells, stars, black holes and the universe as a whole. Its companion, **statistical mechanics**, explains those laws by the motions of enormous numbers of atoms, and introduced the idea of **entropy** as a measure of disorder — the quantity that, more than any other, gives time a direction.

## Who and when

The story starts with the **steam engine**. By 1800 engines built by Thomas Newcomen and improved by James Watt were pumping mines and driving mills across Britain, but no one understood what limited their efficiency. In 1824 a young French military engineer, **Sadi Carnot**, published *Réflexions sur la puissance motrice du feu* (*Reflections on the Motive Power of Fire*). Carnot imagined an ideal engine running in a cycle between a hot and a cold body and argued that its efficiency depended only on the two temperatures — not on whether it used steam, air or anything else. He still thought of heat as a fluid, **caloric**, flowing downhill like water through a mill wheel, but his conclusions survived the fall of that theory.

In the 1840s several people independently arrived at the idea that heat is a form of energy. The German physician **Julius Robert Mayer** reasoned from the colour of sailors' blood in the tropics; the Manchester brewer **James Prescott Joule** measured how much a falling weight driving a paddle wheel warmed water, finding the **mechanical equivalent of heat**; and **Hermann von Helmholtz** stated the general conservation of energy in 1847. Around 1850 **Rudolf Clausius** in Germany and **William Thomson** (later **Lord Kelvin**) in Glasgow reconciled Carnot with Joule and formulated the first and second laws. Clausius coined the word **entropy** in 1865, from the Greek for "transformation", and summed up the subject: the energy of the universe is constant; its entropy tends to a maximum.

The atomic explanation followed. **James Clerk Maxwell** derived the distribution of molecular speeds in a gas in 1860; the Austrian **Ludwig Boltzmann** showed from the 1870s how entropy measures the number of microscopic arrangements consistent with what we see; and the American **Josiah Willard Gibbs** at Yale built the general framework of statistical mechanics and chemical thermodynamics, published in his *Elementary Principles in Statistical Mechanics* (1902). **Walther Nernst** added the third law between 1906 and 1912.

## The core idea

Thermodynamics is summarised in four laws (see [[laws-of-thermodynamics]]):

- **Zeroth law** — if two bodies are each in thermal equilibrium with a third, they are in equilibrium with each other; this makes **temperature** meaningful.
- **First law** — energy is conserved: the change in a system's internal energy equals the heat added minus the work it does.
- **Second law** — the total entropy of an isolated system never decreases; heat flows spontaneously only from hot to cold; no engine can turn heat into work with 100 per cent efficiency.
- **Third law** — as temperature approaches **absolute zero**, entropy approaches a minimum, and absolute zero cannot be reached in a finite number of steps.

A popular summary runs: you can't win (first law), you can't break even (second law), and you can't get out of the game (third law).

## How it works

Classical thermodynamics deals only with large-scale, measurable quantities — **pressure**, **volume**, **temperature**, **internal energy**, **entropy** — and the relationships between them. It does not need to know what matter is made of, which is why Einstein later called it the one physical theory he was convinced would never be overthrown.

**Statistical mechanics** explains *why* the laws hold. A litre of air contains around 10²² molecules. We cannot track them, but we can count the ways they could be arranged. A **macrostate** (say, "gas at 20 °C filling the box") corresponds to a vast number of **microstates** (exact positions and speeds of every molecule). Boltzmann's formula, **S = k log W**, says entropy is proportional to the logarithm of that number W ([[boltzmann-entropy]]). Disordered macrostates have overwhelmingly more microstates than ordered ones, so a system wandering at random through its microstates will almost certainly move towards higher entropy. The second law is therefore statistical: not impossible to violate, only fantastically improbable to violate on any noticeable scale.

**Temperature** in this picture measures the average kinetic energy of molecular motion. **Kelvin**'s absolute scale (1848) sets zero at the point where, classically, that motion would cease: −273.15 °C.

## Key examples

- **Heat engines.** The Carnot efficiency, 1 − T_cold/T_hot (with temperatures in kelvin), caps every power station and car engine; this is why turbines run at the highest temperatures materials can stand ([[carnot-limit]]).
- **Refrigerators and heat pumps** run the cycle backwards, using work to move heat from cold to hot.
- **Chemistry.** Gibbs's free energy combines energy and entropy to predict whether a reaction will run on its own ([[gibbs-free-energy]]).
- **Life.** Living things maintain internal order by consuming low-entropy energy (sunlight, food) and exporting high-entropy heat, as Erwin Schrödinger argued in *What Is Life?* (1944).
- **Black holes.** In the 1970s **Jacob Bekenstein** and **Stephen Hawking** showed that black holes have entropy proportional to the area of their event horizon, and temperature too.

## Key terms

- **System and surroundings** — the part of the world under study, and everything else.
- **Heat** — energy transferred because of a temperature difference.
- **Work** — energy transferred by a force acting through a distance.
- **Internal energy** — the total kinetic and potential energy of a system's particles.
- **Entropy** — Clausius: heat transferred divided by temperature; Boltzmann: a measure of the number of microscopic arrangements.
- **Equilibrium** — a state with no net flows, in which macroscopic properties stop changing.
- **Reversible process** — an idealised process that can be run backwards with no net increase in entropy.
- **Heat death** — the hypothetical final state of the universe at maximum entropy, where no work can be done.
- **Free energy** — the part of a system's energy available to do useful work.

## Criticisms and debates

Boltzmann's statistical explanation was fiercely resisted. The **reversibility paradox**, raised by his friend **Josef Loschmidt** in 1876, asked how time-symmetric laws of molecular motion could produce a one-way increase in entropy. The **recurrence paradox** of **Ernst Zermelo** (1896), based on a theorem of Poincaré, pointed out that a closed system must eventually return arbitrarily close to its starting state. Energeticists such as **Wilhelm Ostwald** and the positivist **Ernst Mach** doubted that atoms existed at all. Boltzmann, worn down by illness and controversy, took his own life in 1906 — shortly before Einstein's 1905 analysis of **Brownian motion** and **Jean Perrin**'s experiments of 1908–09 convinced nearly everyone that atoms were real.

Debates continue. Why was the early universe in such a low-entropy state, which the philosopher David Albert called the **past hypothesis**? Is entropy objective, or does it depend on what an observer knows? The link to information, explored through [[maxwells-demon]], suggests entropy is partly about knowledge. And far-from-equilibrium systems — weather, flames, ecosystems — remain harder to treat; **Ilya Prigogine** won the 1977 Nobel Prize in Chemistry for his work on **dissipative structures**, ordered patterns that arise when energy flows through a system.

## Legacy and why it matters now

Thermodynamics underpins energy engineering, climate science, chemistry and materials science. The second law sets hard limits on how efficiently we can generate electricity, which matters for every debate about energy and emissions. Through Boltzmann's formula and Claude Shannon's information theory, entropy became a bridge between physics and computing. And the second law remains the best answer physics has to the question of why we remember the past and not the future ([[arrow-of-time]]).

## Threads

- [[industrial-revolution]] — Steam engines came first; thermodynamics was created to understand them.
- [[information-theory]] — Shannon's formula for information mirrors Boltzmann's formula for entropy.
- [[abiogenesis]] — Schrödinger's 'What is Life?' described living things as islands of order feeding on energy.
- [[condensed-matter]] — Phase transitions such as melting and magnetism are explained by statistical mechanics.
- [[internal-combustion-engine]] — Every car engine is a heat engine whose efficiency is capped by the second law.
- [[weather-forecasting]] — Weather is the thermodynamics of moist air on a rotating planet, which forecasters solve numerically.
