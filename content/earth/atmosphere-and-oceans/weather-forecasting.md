---
title: Weather forecasting and chaos
summary: From FitzRoy's storm warnings to supercomputers and Lorenz's butterfly, how we learned to predict the weather — and its limits.
order: 2
---

**Numerical weather prediction** treats the atmosphere as a fluid obeying known laws — Newton's laws of motion, conservation of mass and energy, and the gas laws — and calculates how its present state will evolve.

## The pioneers

**Robert FitzRoy**, head of Britain's new Meteorological Department, used telegraphed observations to issue storm warnings and, from 1861, the first published "forecasts" (a word he coined in this sense). In 1904 the Norwegian physicist **Vilhelm Bjerknes** set out the programme: weather forecasting is an initial-value problem — know the present state precisely, solve the equations, and you know the future. His **Bergen School** gave forecasters the language of **air masses**, **warm and cold fronts** and **occlusions**.

**Lewis Fry Richardson**, a Quaker ambulance driver on the Western Front, tried it by hand, computing a six-hour forecast for central Europe. Published in *Weather Prediction by Numerical Process* (1922), it was badly wrong because of problems with the starting data, but the method was sound. He imagined a "forecast factory" of 64,000 human computers working in a great hall. In 1950 **Jule Charney**, **Ragnar Fjørtoft** and **John von Neumann** produced the first successful computer forecasts on **ENIAC** at Princeton.

## Lorenz and the butterfly

In 1961 at MIT, **Edward Lorenz** restarted a simple weather simulation from rounded-off numbers and found that the tiny difference grew until the forecast was completely different. His 1963 paper "Deterministic Nonperiodic Flow" founded **chaos theory**; a 1972 talk asked whether the flap of a butterfly's wings in Brazil could set off a tornado in Texas. The lesson: even perfect equations cannot forecast detailed weather much beyond about two weeks, because small errors in the starting state amplify.

## Forecasting today

Forecast centres such as the **European Centre for Medium-Range Weather Forecasts** (ECMWF, founded 1975) and Australia's **Bureau of Meteorology** run global models on supercomputers, fed by satellites, radiosondes, aircraft and ocean buoys through **data assimilation**. **Ensemble forecasts** run dozens of slightly varied starting states to give probabilities. Forecast skill has improved by roughly a day per decade: a five-day forecast now is about as good as a three-day forecast was decades ago. Since 2023, machine-learning models such as Google DeepMind's GraphCast have matched or beaten physics-based models on many measures.

## Threads

- [[chaos-theory]] — Lorenz's weather model is the origin of chaos theory and the butterfly effect.
- [[computing]] — Weather prediction was one of the first civilian uses of electronic computers.
- [[probability]] — Ensemble forecasting turns a single prediction into a probability, such as a 70 per cent chance of rain.
