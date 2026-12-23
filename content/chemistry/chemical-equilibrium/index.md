---
title: Chemical equilibrium and thermodynamics
summary: Why reactions go in the direction they do, why they stop where they stop, and how energy and entropy decide the balance.
order: 5
---

Mix two substances and something happens — but how far does it go, and why does it stop? A burning match runs to completion; dissolving salt stops once the water is saturated; the ammonia that feeds half of humanity forms only partially however long you wait. **Chemical equilibrium** is the study of where reactions settle, and **chemical thermodynamics** is the deeper account of *why* they settle there, in terms of energy and entropy. Together they turned chemistry from a catalogue of recipes into a predictive science, and they underpin everything from industrial plants to the acidity of the oceans and the chemistry of your own blood.

## Who and when

The story runs through the nineteenth century and across Europe and America.

- **Claude-Louis Berthollet** (France), travelling with Napoleon's expedition to Egypt (1798–1801), noticed natural soda forming at salt lakes by a reaction that ran *backwards* compared with the laboratory. In *Essai de statique chimique* (1803) he argued that the amount of each substance present, not just a fixed "affinity", decides which way a reaction goes.
- **Germain Hess** (Swiss-born, working in St Petersburg) showed in 1840 that the heat released in a reaction is the same whatever route it takes — **Hess's law**, an early statement of energy conservation in chemistry.
- **Rudolf Clausius** and **William Thomson (Lord Kelvin)** built the laws of [[thermodynamics|thermodynamics]] around steam engines in the 1850s–60s; Clausius coined the word **entropy** in 1865.
- **Cato Guldberg** and **Peter Waage**, Norwegian brothers-in-law, published the **law of mass action** in 1864.
- **Josiah Willard Gibbs** at Yale published *On the Equilibrium of Heterogeneous Substances* (1875–1878), the founding text of chemical thermodynamics.
- **Jacobus van 't Hoff** (Netherlands) linked the equilibrium constant to heat and temperature in *Études de dynamique chimique* (1884) and won the first Nobel Prize in Chemistry in 1901.
- **Henry Le Chatelier** (France) stated his principle of how equilibria respond to disturbance in 1884.
- **Walther Nernst** (Germany) added the **heat theorem** (1906), the seed of the third law, and **Fritz Haber** and **Carl Bosch** turned equilibrium theory into the most consequential industrial process of the twentieth century.

## The core idea

Most reactions are **reversible**. Reactants turn into products, but products also turn back into reactants. At first the forward reaction dominates; as products build up, the reverse reaction speeds up; eventually the two rates are equal. Nothing visible changes any more, but at the molecular level reactions are still happening furiously in both directions. This is **dynamic equilibrium**.

The position of that balance can be summarised by a single number, the **equilibrium constant**, *K*. For a reaction aA + bB ⇌ cC + dD, *K* is the ratio of product concentrations to reactant concentrations, each raised to the power of its coefficient in the balanced equation. A huge *K* (say 10⁴⁰) means the reaction effectively goes to completion; a tiny *K* means barely any product forms. See [[law-of-mass-action]].

Thermodynamics explains what sets *K*. Every reaction has a change in **Gibbs free energy**, ΔG, which combines two tendencies: the drive to release energy (lower **enthalpy**, H) and the drive to spread energy and matter out (higher **entropy**, S). Gibbs's relation **ΔG = ΔH − TΔS** says that a reaction is spontaneous if ΔG is negative. And the standard free-energy change fixes the equilibrium constant through **ΔG° = −RT ln K**. Energy and entropy, in other words, decide where the balance lies. See [[gibbs-free-energy]].

## How it works

### Three questions about any reaction

Chemists separate three questions that are easy to confuse:

1. **Does it want to happen?** — thermodynamics (the sign of ΔG).
2. **How far will it go?** — equilibrium (the size of *K*).
3. **How fast will it get there?** — kinetics, a separate matter covered in [[reaction-rates]].

Diamond turning into graphite has a negative ΔG at room temperature, so thermodynamics says diamonds "should" turn into pencil lead. They don't, on any human timescale, because the rate is vanishingly slow. Thermodynamics tells you the destination; it says nothing about the speed of the journey.

### Shifting the balance

Because *K* is fixed at a given temperature, chemists can push an equilibrium by changing conditions. **Le Chatelier's principle** gives the rule of thumb: a system at equilibrium responds to a disturbance in the way that partly undoes it. Add more reactant and more product forms; remove product and the reaction keeps running; raise the pressure on a gas reaction and it shifts towards the side with fewer gas molecules. Temperature is special: it changes *K* itself, favouring the heat-absorbing (**endothermic**) direction when warmed. See [[le-chatelier-principle]].

### Phases and the phase rule

Gibbs extended equilibrium thinking beyond single reactions to whole systems of solids, liquids and gases. His **phase rule**, F = C − P + 2, relates the number of independently variable conditions (F, degrees of freedom) to the number of components (C) and phases (P). It explains why pure water's ice, liquid and vapour can coexist only at one temperature and pressure — the **triple point** — and it became the basis of metallurgy, geology and materials science through **phase diagrams**.

## Key arguments and examples

- **The Haber–Bosch process.** Nitrogen and hydrogen form ammonia (N₂ + 3H₂ ⇌ 2NH₃). The reaction releases heat, so low temperature favours ammonia — but at low temperature it is too slow. High pressure favours ammonia because four gas molecules become two. The industrial compromise (roughly 400–500 °C, hundreds of atmospheres, an iron catalyst, recycling of unreacted gas) is textbook equilibrium reasoning. See [[haber-bosch-process]].
- **Blood and buffers.** Human blood is held near pH 7.4 by the carbonic acid–bicarbonate equilibrium. Breathe faster and you remove carbon dioxide, shifting the equilibrium and raising the pH — the physiology of hyperventilation is Le Chatelier in action.
- **Ocean acidification.** As the oceans absorb extra carbon dioxide, the equilibria linking dissolved CO₂, carbonic acid, bicarbonate and carbonate shift, lowering pH and reducing the carbonate that corals and shellfish need to build their skeletons.
- **Batteries.** The voltage of a cell is directly tied to ΔG by ΔG = −nFE; a flat battery is one whose chemistry has reached equilibrium (see [[electrochemistry]]).
- **Life itself** runs far from equilibrium. Cells couple energetically "uphill" reactions to "downhill" ones, chiefly the breakdown of ATP, so that the overall ΔG is negative. A living thing at full equilibrium is dead.

## Key terms

- **Dynamic equilibrium** — the state in which forward and reverse reaction rates are equal, so concentrations stay constant.
- **Equilibrium constant (K)** — the ratio of products to reactants at equilibrium, each raised to the power of its stoichiometric coefficient.
- **Reaction quotient (Q)** — the same ratio calculated at any moment; if Q < K the reaction runs forward, if Q > K it runs backward.
- **Enthalpy (H)** — heat content at constant pressure; ΔH is negative for **exothermic** reactions.
- **Entropy (S)** — a measure of how many ways energy and matter can be arranged; roughly, dispersal or disorder.
- **Gibbs free energy (G)** — H − TS; the energy available to do useful work at constant temperature and pressure.
- **Spontaneous** — thermodynamically favourable (ΔG < 0), which does not mean fast.
- **Standard state** — the reference conditions (usually 1 bar and a stated temperature) used for tabulating thermodynamic values.
- **Phase rule** — Gibbs's formula relating degrees of freedom, components and phases.

## Criticisms and debates

Classical thermodynamics is one of the most secure parts of science — Einstein famously regarded it as the physical theory least likely ever to be overthrown — but its scope has been argued over.

- **Equilibrium versus real systems.** Most interesting systems, from engines to cells to weather, are not at equilibrium. **Ilya Prigogine** (Nobel Prize 1977) developed the thermodynamics of systems far from equilibrium, showing that energy flowing through an open system can create order — **dissipative structures** such as convection cells and oscillating reactions. Whether this explains the origin of biological organisation remains debated.
- **What is entropy, really?** Clausius defined entropy in terms of heat; **Ludwig Boltzmann** reinterpreted it statistically, as the logarithm of the number of molecular arrangements (S = k log W). The statistical view raised hard questions about time's arrow and about why the universe began in a low-entropy state — questions still open in physics.
- **"Disorder" as a metaphor.** Teachers increasingly warn that describing entropy as "messiness" misleads: crystals can form spontaneously because the surroundings gain more entropy than the system loses. Energy dispersal is the better picture.
- **The ethics of application.** The same equilibrium chemistry that produced synthetic fertiliser also supplied explosives for the First World War, and Haber himself pioneered chlorine gas warfare — a standing case study in the moral responsibilities of scientists.

## Legacy and why it matters now

Equilibrium and thermodynamics are the silent accounting system of the material world. Every chemical engineer sizing a reactor, every geochemist reading a rock's formation temperature, every pharmacologist asking how tightly a drug binds its target (a binding constant is just an equilibrium constant) relies on Gibbs's framework. Climate science depends on the carbonate equilibria of the oceans; materials science on phase diagrams; biochemistry on the free-energy bookkeeping of metabolism.

The ideas also cross into other fields. Economists borrowed the language of **equilibrium** — Léon Walras's general equilibrium was explicitly modelled on physical mechanics — and ecologists speak of systems settling into stable states and being pushed between them. The deepest lesson of thermodynamics, that order can only be bought by exporting disorder somewhere else, applies to refrigerators, cities and living cells alike.

## Threads

- [[thermodynamics]] — Chemical thermodynamics applies the physicists' laws of energy and entropy to reactions, mixtures and phases.
- [[supply-and-demand]] — Market equilibrium, where opposing pressures balance, borrows the same picture as chemical equilibrium: a dynamic balance that shifts when conditions change.
- [[ecology]] — Ocean acidification is a shift in carbonate equilibria that ripples through marine ecosystems.
- [[abiogenesis]] — Life must run far from equilibrium, coupling uphill reactions to downhill ones; how that first began is the puzzle of life's origin.
- [[industrial-revolution]] — Equilibrium theory turned chemistry into an engineering discipline, producing the large-scale chemical industry of the late nineteenth and twentieth centuries.
- [[atomic-theory]] — The law of mass action and equilibrium constants only make sense once reactions are counted molecule by molecule in fixed ratios.
- [[chaos-theory]] — Prigogine's far-from-equilibrium thermodynamics and nonlinear dynamics share the insight that open systems can organise themselves into patterns.
