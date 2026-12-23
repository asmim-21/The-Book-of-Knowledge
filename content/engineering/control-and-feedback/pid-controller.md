---
title: The PID controller
summary: The proportional–integral–derivative law that runs most of the world's industrial control loops.
order: 2
---

The **PID controller** is the workhorse of control engineering. Surveys of process industries have long found that the great majority of control loops in refineries, paper mills and factories use some form of it. Its action is the sum of three terms, each computed from the **error** *e* — the gap between the set point and the measured value.

## The three terms

- **Proportional (P)** — act in proportion to the present error. Big error, big correction. On its own it usually leaves a small permanent **steady-state error**, because once the error is small the push is too weak to finish the job against a steady load.
- **Integral (I)** — act in proportion to the accumulated error over time. Any persistent offset keeps building up the integral until the actuator does enough to remove it. This eliminates steady-state error but adds lag and can cause overshoot.
- **Derivative (D)** — act in proportion to how fast the error is changing. It anticipates, braking the response before it overshoots, much as a driver eases off when closing quickly on a target speed. It amplifies sensor noise, so it is often filtered or left out.

The engineer's job is **tuning**: choosing the three gains, *K*p, *K*i and *K*d.

## History

**Nicolas Minorsky**, a Russian-born engineer working for the US Navy, published *Directional Stability of Automatically Steered Bodies* in 1922. He had watched helmsmen and noticed that they responded not only to how far the ship was off course but to the accumulated drift and to how fast it was swinging, and he wrote that behaviour as a three-term law, testing it on the battleship USS *New Mexico*. Pneumatic PID controllers spread through the process industries in the 1930s, and in 1942 **John Ziegler** and **Nathaniel Nichols** of the Taylor Instrument Companies published the **Ziegler–Nichols** tuning rules, still taught today: raise the proportional gain until the loop oscillates steadily, then set all three gains from that critical gain and period.

## Practical wrinkles

Real PID loops need **anti-windup**: if a valve is already fully open, the integral term keeps growing uselessly and causes a large overshoot later. Digital controllers now implement PID in a few lines of code, often with **auto-tuning**. A drone's flight controller typically runs nested PID loops hundreds of times a second for attitude and position.

## Threads

- [[calculus]] — The three terms are the error itself, its integral and its derivative: calculus turned directly into a machine.
- [[statistical-process-control]] — Statistical process control watches a production process for drift, while PID loops correct drift continuously and automatically.
- [[psychology]] — Minorsky built the PID law by studying how skilled human helmsmen actually behaved.
