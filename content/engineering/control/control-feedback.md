---
title: Negative and positive feedback
summary: Feeding a system's output back to its input, either to cancel deviations or to amplify them.
order: 1
---

**Feedback** means routing information about a system's output back to influence its input. Which way the signal is turned makes all the difference.

## Negative feedback

In **negative feedback** the returned signal opposes the deviation. A room gets too warm, the thermostat switches the heater off; it cools, the heater comes on. The error is always pushed back towards zero, so the system settles near its set point. Negative feedback brings three gifts. It **rejects disturbances** (an open window is compensated automatically). It **reduces sensitivity** to the plant's own imperfections, because the result depends mainly on the accuracy of the measurement. And it can **linearise** a messy, nonlinear device.

The classic demonstration is **Harold Black**'s negative feedback amplifier, sketched at Bell Labs in 1927. Vacuum-tube amplifiers drifted and distorted, which was intolerable when a transcontinental telephone call passed through dozens of them. Black fed part of the output back, inverted, so that the overall gain fell — but became fixed almost entirely by a pair of stable passive resistors. Throwing away gain to buy precision seemed absurd to many at the time; it is now the basis of the **operational amplifier**, the building block of analogue electronics.

## Positive feedback

In **positive feedback** the returned signal reinforces the deviation, so small changes grow. Examples include the howl when a microphone is held near its own speaker, a nuclear chain reaction, bank runs, and the snap action of an electronic **flip-flop** or **Schmitt trigger**, which uses positive feedback deliberately so a circuit jumps cleanly between two states. Oscillators — the crystal clock in every computer — use controlled positive feedback to sustain a steady rhythm.

## The danger: delay

Negative feedback becomes positive if it arrives late. A shower that takes ten seconds to respond tempts you to overcorrect hot, then cold. Every real loop has lag, and if the phase delay reaches half a cycle at a frequency where the loop gain is still above one, the correction reinforces the error and the system oscillates. That is why **stability analysis** sits at the centre of control engineering.

## Where it shows up

Physiologist **Walter Cannon** named biological self-regulation **homeostasis** in the 1920s, and the vocabulary of negative and positive feedback now runs through endocrinology, ecology, climate science (ice–albedo feedback) and economics.

## Threads

- [[electrical-transistor]] — Transistor amplifiers and op-amps depend on Black's negative feedback to turn imprecise devices into precise circuits.
- [[ecology]] — Predator–prey cycles and population regulation are feedback loops, sometimes stabilising, sometimes runaway.
- [[chaos]] — Nonlinear feedback with delay can produce oscillation and chaos instead of calm settling.
