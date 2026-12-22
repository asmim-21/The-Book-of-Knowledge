---
title: The Kalman filter
summary: An algorithm that blends a model's predictions with noisy measurements to estimate where a system really is.
order: 4
---

To control a system you must know its state — a spacecraft's position and velocity, a car's heading — but sensors are noisy and many quantities cannot be measured directly. The **Kalman filter** is the best-known answer: a recursive algorithm that produces an optimal running estimate of a system's state from imperfect data.

## Who and when

**Rudolf E. Kálmán**, a Hungarian-born engineer and mathematician working in the United States, published *A New Approach to Linear Filtering and Prediction Problems* in 1960, building on the **state-space** view of systems he was developing at the time. Related work came from **Peter Swerling** and, for continuous time, **Richard Bucy** (hence the Kalman–Bucy filter). Wiener had solved a filtering problem in the 1940s, but his method was awkward to compute; Kálmán's could run step by step on a small digital computer.

**Stanley Schmidt** at NASA's Ames Research Center saw its value for navigation and led the work that extended it to nonlinear problems — the **extended Kalman filter** — for the Apollo programme. Apollo's onboard guidance computer used it to fuse star sightings and radar data on the way to the Moon.

## How it works

The filter cycles through two steps.

1. **Predict.** Use a model of the physics to project the state forward in time, and also project how uncertain that estimate has become (its **covariance**).
2. **Update.** When a measurement arrives, compare it with what the prediction expected. Correct the estimate by a fraction of the difference — the **Kalman gain** — which is large if the measurement is precise and the prediction uncertain, small if the reverse.

For linear systems with Gaussian noise, this is provably the minimum-variance estimate. It weighs evidence much as **Bayesian** reasoning does: prior belief plus new data gives an updated belief.

## Where it shows up

GPS receivers, aircraft inertial navigation, phone orientation sensors, robot localisation, weather forecasting (in large-ensemble forms), economics and finance all use Kalman filtering or its descendants such as the **unscented** and **particle filters**. It is a classic case of a theoretical result becoming indispensable within a decade.

## Threads

- [[probability]] — The filter is Bayesian updating made fast: Gaussian beliefs revised by each new measurement.
- [[cosmology]] — Spacecraft navigation, from Apollo to deep-space probes, relies on Kalman estimation to track position among the planets.
- [[control-stability]] — Classical stability analysis assumes the state is known; Kalman's state-space work supplied estimation to go with it.
