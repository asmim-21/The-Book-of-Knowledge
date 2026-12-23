---
title: Stability, from Maxwell to Bode
summary: The mathematics that tells engineers whether a feedback loop will settle down or shake itself apart.
order: 3
---

A feedback system is **stable** if, after a disturbance, it returns to rest rather than oscillating ever more wildly. Deciding this before the machine is built is the central problem of control theory, and its history spans a century.

## Maxwell and the characteristic equation

In *On Governors* (1868), **James Clerk Maxwell** analysed why some steam-engine governors hunted. He linearised the equations of engine and governor about their running speed and reduced them to a **characteristic polynomial**. Each root describes a mode of motion; if every root has a negative real part, all modes decay. If any has a positive real part, it grows. Maxwell solved the third-order case but could not find a general rule for higher orders.

**Edward Routh** supplied one in his Adams Prize essay of 1877, a tabular procedure that counts unstable roots without solving the polynomial. **Adolf Hurwitz**, asked by the Swiss engineer **Aurel Stodola** about turbine regulators, found an equivalent determinant test in 1895; together they are the **Routh–Hurwitz criterion**. **Aleksandr Lyapunov** in 1892 went further, defining stability for nonlinear systems through an energy-like function that must always decrease.

## Nyquist and Bode: listening to frequencies

At Bell Labs, feedback amplifiers were too complex for polynomial methods but easy to measure. **Harry Nyquist**'s *Regeneration Theory* (1932) showed how to judge stability from the **frequency response** of the open loop: plot it as a curve in the complex plane and see whether it encircles the critical point −1. **Hendrik Bode** turned this into a design method. On a **Bode plot** — gain and phase against frequency on logarithmic scales — the engineer reads off the **gain margin** (how much the gain could rise before instability) and **phase margin** (how much extra delay the loop could tolerate). Margins of around 6 dB and 45° are common rules of thumb.

## Why it matters

Stability margins are a measure of humility: they leave room for the model being wrong. Bode also proved fundamental limits — reducing a loop's sensitivity to disturbances in one frequency band forces it up in another. Every aircraft flight-control law, power-grid regulator and hard-drive servo is certified against these criteria.

## Threads

- [[watt-separate-condenser]] — Watt's improved engine carried the centrifugal governor whose instabilities Maxwell set out to explain.
- [[electromagnetism]] — Maxwell wrote *On Governors* in the same decade as his equations of electromagnetism, applying the same mathematical physics to machines.
- [[mathematics]] — The criteria rest on complex analysis and the algebra of polynomial roots.
