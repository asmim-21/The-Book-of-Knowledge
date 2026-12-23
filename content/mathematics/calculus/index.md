---
title: Calculus
summary: The mathematics of change and motion, developed by Newton and Leibniz.
order: 3
---

Calculus is the mathematics of things that change continuously: the speed of a falling stone at one instant, the area under a curved line, the way a population grows or heat spreads through metal. It has two halves. **Differential calculus** asks how fast something is changing at a given moment (the slope of a curve). **Integral calculus** asks how much has accumulated over a stretch (the area under a curve). The great discovery of the seventeenth century was that these two problems are inverses of one another. With that insight, credited jointly to **Isaac Newton** and **Gottfried Wilhelm Leibniz**, mathematics gained a general method for describing motion, and modern physics, engineering and economics were built on it.

## Who and when

Calculus did not appear from nowhere. Its roots run back more than two thousand years and across several civilisations.

- **Ancient Greece.** **Eudoxus of Cnidus** (4th century BCE) devised the **method of exhaustion**: trap a curved area between ever finer inscribed and circumscribed polygons until no gap remains. **Archimedes of Syracuse** (c. 287–212 BCE) used it to find the area of a parabolic segment and the volume of a sphere, and in his treatise *The Method*, rediscovered in a palimpsest in 1906, he reveals that he first found results by imagining shapes sliced into infinitely thin strips.
- **China.** **Liu Hui**, commenting on *The Nine Chapters on the Mathematical Art* in 263 CE, doubled the sides of a polygon inscribed in a circle again and again to approximate π, and **Zu Chongzhi** (5th century) reached the remarkably good fraction 355/113.
- **The Islamic world.** **Ibn al-Haytham** (c. 965–1040) in Cairo worked out formulas for sums of fourth powers and used them to find the volume of a solid formed by spinning a parabola — an integration in all but name.
- **India.** The **Kerala school** of astronomer-mathematicians, beginning with **Madhava of Sangamagrama** (c. 1340–1425), found infinite series for π, sine and cosine some 250 years before Europe (see [[kerala-school]]).
- **Early modern Europe.** **Bonaventura Cavalieri** treated areas as sums of "indivisibles" (1635); **Pierre de Fermat** found tangents and maxima with his method of *adequality*; **John Wallis** published *Arithmetica Infinitorum* (1656); and **Isaac Barrow**, Newton's teacher at Cambridge, gave a geometric form of the link between tangents and areas.

The decisive step came in two places at once. Newton worked out his **method of fluxions** in 1665–66, the "miracle years" when Cambridge was closed by plague, but published little of it for decades. Leibniz developed his version in Paris around 1675 and published it first, in the journal *Acta Eruditorum* in 1684 (differentiation) and 1686 (integration). The result was one of the bitterest priority disputes in history ([[newton-leibniz-priority-dispute]]).

## The core idea

Imagine driving a car. Your **position** changes over time. Your **velocity** is the rate at which position changes; your **acceleration** is the rate at which velocity changes. Average speed over an hour is easy: distance divided by time. But what is your speed at *exactly* 2:15 pm? Over a zero-length interval you travel zero distance in zero time, and 0/0 means nothing.

Calculus solves this by taking shorter and shorter intervals and asking what value the average speed *approaches*. That approached value is the **derivative**. Going the other way, if you know your speed at every instant, you can recover the total distance by adding up the contributions of countless tiny slices of time — the **integral**. The **fundamental theorem of calculus** ([[fundamental-theorem-of-calculus]]) says that differentiation and integration undo each other, which turns hard area problems into easier problems of reversing derivatives.

## How it works

### Two notations

Newton wrote a changing quantity as a *fluent* and its rate of change as a *fluxion*, marked with a dot over the letter (ẋ). Leibniz wrote **dy/dx** for the ratio of an infinitely small change in y to one in x, and introduced the elongated S, **∫**, from the Latin *summa*, for integration. Leibniz's notation proved far more flexible: it makes rules like the **chain rule** look almost like fraction cancelling, and continental mathematicians who used it — the brothers **Jakob and Johann Bernoulli**, **Leonhard Euler**, **Joseph-Louis Lagrange** — raced ahead of the British, who loyally stuck to dots for over a century.

### The rules

Once the derivative is defined, a small toolkit handles almost any formula: the **power rule** (the derivative of xⁿ is nxⁿ⁻¹), the **product rule**, the **quotient rule** and the **chain rule** for functions inside functions. Integration has its own techniques — substitution, integration by parts, partial fractions — though it is harder, and many simple-looking functions have no neat integral at all.

### Infinite series

Calculus goes hand in hand with expressing functions as endless sums. **Brook Taylor** (1715) and **Colin Maclaurin** showed how to write sine, cosine and the exponential function as infinite polynomials. Euler used such series boldly, arriving at results like the sum of the reciprocal squares, 1 + 1/4 + 1/9 + … = π²/6 (the **Basel problem**, 1734).

### Differential equations

The deepest use of calculus is the **differential equation**: a law stated as a relation between a quantity and its rates of change. Newton's second law, force equals mass times acceleration, is one. So are Maxwell's equations of electromagnetism and the equations for heat, waves and fluid flow ([[differential-equations]]).

## Key arguments and examples

- **Planetary motion.** In the *Principia* (1687), Newton showed that an inverse-square law of gravity implies Kepler's elliptical orbits. Though he dressed the proofs in classical geometry, the reasoning was calculus.
- **Optimisation.** Setting a derivative to zero finds maxima and minima: the cheapest shape for a tin can, the angle that sends a projectile furthest, the output that maximises a firm's profit.
- **The brachistochrone.** In 1696 Johann Bernoulli challenged Europe to find the curve of fastest descent between two points. Newton, Leibniz, L'Hôpital and Jakob Bernoulli solved it (the answer is a cycloid), launching the **calculus of variations**, which finds whole curves that optimise something.
- **The first textbook.** The Marquis de **L'Hôpital**'s *Analyse des infiniment petits* (1696), largely based on lessons bought from Johann Bernoulli, spread Leibnizian calculus across Europe.

## Key terms

- **Function** — a rule assigning each input exactly one output, such as position as a function of time.
- **Limit** — the value a quantity approaches as its input approaches some point.
- **Derivative** — the instantaneous rate of change of a function; geometrically, the slope of its tangent line.
- **Integral** — the accumulated total of a quantity; geometrically, the area under a curve.
- **Infinitesimal** — an "infinitely small" quantity, greater than zero but smaller than any positive number.
- **Fluxion** — Newton's term for a rate of change.
- **Method of exhaustion** — the Greek technique of approximating curved areas with polygons.
- **Taylor series** — the representation of a function as an infinite sum of powers.
- **Differential equation** — an equation relating a function to its derivatives.

## Criticisms and debates

### The infinitesimal problem

Early calculus worked spectacularly but rested on shaky ground. Infinitesimals were treated as non-zero when dividing by them, then as zero when discarding them. In *The Analyst* (1734), the philosopher-bishop **George Berkeley** mocked this inconsistency, arguing that mathematicians who accepted such mysteries had no right to scoff at religious ones. It took until the nineteenth century, through **Augustin-Louis Cauchy** and **Karl Weierstrass**, for calculus to be rebuilt on the rigorous idea of the limit ([[limits]]). Further foundational work by **Bernhard Riemann** (a precise definition of the integral, 1854) and **Henri Lebesgue** (a more powerful integral, 1902) followed.

### Who really invented it?

Most historians now accept that Newton and Leibniz discovered calculus independently, and that the Kerala school had found many of its series results earlier. Whether Kerala ideas reached Europe — perhaps through Jesuit missionaries active in Kerala in the sixteenth century — has been proposed but remains unproven and debated.

## Legacy and why it matters now

Calculus is the working language of the physical sciences. Every orbit computed for a spacecraft, every weather forecast, every bridge load calculation and every circuit design rests on it. Economists borrowed it for **marginal analysis**: the extra cost of one more unit is a derivative. Biologists use it to model epidemics and predator–prey cycles; financiers price options with the Black–Scholes equation (1973), a differential equation from physics recast for markets; and machine learning trains neural networks by **gradient descent**, nudging millions of parameters downhill along derivatives.

It also reshaped philosophy. The success of calculus fed the Enlightenment picture of a clockwork universe whose future follows from its present state — an image that **Pierre-Simon Laplace** made famous and that [[chaos-theory]] theory would later complicate. And the long struggle to make sense of the infinitely small fed straight into Cantor's mathematics of the infinitely large ([[set-theory]]).

## Threads

- [[newtonian-mechanics]] — Newton invented calculus partly to describe motion and gravity.
- [[supply-and-demand]] — Marginal economics is calculus: the value of one more unit is a derivative.
- [[electromagnetism]] — Maxwell's laws of electromagnetism are a set of differential equations, and calculus predicted that light is an electromagnetic wave.
- [[heliocentrism]] — Calculus let Newton derive Kepler's elliptical orbits around the Sun from a single law of gravity.
- [[islamic-golden-age]] — Ibn al-Haytham's summation of powers to find the volume of a paraboloid anticipated integration.
- [[artificial-intelligence]] — Neural networks learn by gradient descent, following derivatives computed by the chain rule.
- [[set-theory]] — Making the infinitely small rigorous led directly to Cantor's study of the infinitely large.
