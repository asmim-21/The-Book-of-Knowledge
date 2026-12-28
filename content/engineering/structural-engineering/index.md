---
title: Structures and the strength of materials
summary: How engineers learned to calculate the forces inside beams, columns, trusses and towers, turning builders' rules of thumb into a predictive science.
order: 2
---

Every bridge, building, ship hull, aircraft wing and bicycle frame is a **structure**: an arrangement of material whose job is to carry loads safely to the ground or to wherever they must go. **Structural engineering** and its companion science, the **strength of materials** (also called *mechanics of materials*), ask two questions. What forces flow through each part of a structure? And will the material at each point survive those forces without breaking, yielding too far, or bending so much that the structure becomes useless? Answering them by calculation, rather than by precedent alone, was one of the great achievements of the scientific revolution and the industrial age.

## Who and when

### From rules to theory

Ancient and medieval builders worked by proportion (see [[ancient-engineering]]). The turn came with **Galileo Galilei**, whose *Discourses and Mathematical Demonstrations Relating to Two New Sciences* (1638) treated the strength of a cantilever beam as a mathematical problem. Galileo's analysis was partly wrong — he misplaced the axis about which a beam bends — but he grasped two lasting truths: that a beam's strength depends on the square of its depth, so a plank is far stronger on edge than flat; and the **square–cube law**, which explains why a structure cannot simply be scaled up, because weight grows with the cube of size while the strength of cross-sections grows only with the square. This is why giants, and giant bridges, need different proportions.

**Robert Hooke** published his law of elasticity in 1678 — that within limits, the extension of a spring is proportional to the force on it — and also saw that the ideal shape for an arch is a hanging chain turned upside down, an insight he shared with **Christopher Wren** during the rebuilding of St Paul's Cathedral after the Great Fire of London. **Edme Mariotte**, **Jacob Bernoulli** and **Leonhard Euler** developed the mathematics of bending; Euler's 1744 work on elastic curves gave the formula for the buckling of columns. **Giovanni Poleni**, asked in 1743 to assess cracks in the dome of St Peter's in Rome, used Hooke's hanging-chain principle to show the dome was safe if restrained by additional iron ties — one of the first scientific structural assessments of an existing building.

### The engineer's science

The French state, with its schools of engineering (the *École des ponts et chaussées*, 1747, and the *École polytechnique*, 1794), turned these results into a teachable discipline. **Charles-Augustin de Coulomb** analysed beams, retaining walls and soil (1773); **Claude-Louis Navier**'s lectures of 1826 at the École des ponts et chaussées set out beam theory in the form engineers still learn; **Augustin-Louis Cauchy** (1822) defined stress at a point mathematically; and **Thomas Young** in Britain (1807) described the elastic stiffness of materials that now bears his name. Later in the nineteenth century, **Barré de Saint-Venant**, **James Clerk Maxwell**, **Karl Culmann** (graphic statics), **Luigi Cremona**, **Otto Mohr** (the stress circle, 1882) and **Carlo Alberto Castigliano** (energy methods, 1879) gave engineers powerful tools for analysing complex frames.

### Iron, steel and the great structures

Theory arrived just as materials changed. Cast and wrought iron, then steel, made possible the Iron Bridge at Coalbrookdale (1779), Thomas Telford's Menai suspension bridge (1826), Robert Stephenson's tubular Britannia Bridge (1850) and Isambard Kingdom Brunel's railway works. The **Forth Bridge** in Scotland (1890), by John Fowler and Benjamin Baker, used a massive steel cantilever design partly as a reaction to the collapse of the Tay Bridge in 1879. In New York, **John A. Roebling** designed the **Brooklyn Bridge** (opened 1883); after his death the work was led by his son **Washington Roebling** and, when Washington was disabled by decompression sickness, by his wife **Emily Warren Roebling**, who became its de facto field engineer. **Gustave Eiffel**'s tower (1889) was a showpiece of wrought-iron lattice design shaped largely by wind loads.

Reinforced concrete — patented in forms by **Joseph Monier** (1867) and developed into a building system by **François Hennebique** in the 1890s — combined concrete's compressive strength with steel's tensile strength. **Eugène Freyssinet** pioneered **prestressed concrete** in the 1920s and 1930s, squeezing concrete in advance so it never goes into tension. Skyscrapers rose on steel frames, starting with **William Le Baron Jenney**'s Home Insurance Building in Chicago (1885). The Bangladeshi-American engineer **Fazlur Rahman Khan** reinvented tall-building structure in the 1960s and 1970s with the **framed tube** and **trussed tube**, used in Chicago's John Hancock Center (1969) and Sears (now Willis) Tower (1973), which let towers resist wind with far less steel. The Burj Khalifa in Dubai (2010), structural engineer **William F. Baker** of SOM, uses a "buttressed core" to reach 828 metres.

### The computer age

From the 1940s onwards, the matrix methods of structural analysis and then the **finite element method** — given its name by **Ray Clough** in 1960, building on work by **Richard Courant**, **John Argyris** and engineers at Boeing including **M. J. Turner** — allowed structures to be divided into thousands of small elements and solved by computer. Today almost every significant structure is modelled this way.

## The core idea

Structural engineering rests on a few principles:

- **Equilibrium** — every part of a structure at rest must have its forces and moments balanced, a direct application of Newton's laws. This is the realm of **statics**.
- **Compatibility** — the parts must deform together without gaps or overlaps.
- **Constitutive behaviour** — each material has a characteristic relation between **stress** (force per area) and **strain** (relative deformation), described by properties such as Young's modulus and yield strength ([[stress-and-strain]]).
- **Load paths** — loads must travel continuously from where they act to the foundations. Good structural design makes the path short, direct and redundant.

Structural members carry load in a handful of ways: **tension** (cables, ties), **compression** (columns, arches), **bending** (beams, slabs; [[beams-and-bending]]), **shear** and **torsion**. The most efficient structures turn bending into pure tension or compression: the suspension cable and the arch are mirror images, and the triangulated **truss** breaks a large span into members that are only pulled or pushed ([[trusses]]).

## How it works in practice

An engineer first defines the **loads**: **dead loads** (the structure's own weight), **live or imposed loads** (people, vehicles, furniture), and **environmental loads** (wind, snow, earthquake, temperature). Codes of practice — in Australia the AS/NZS 1170 series, in Europe the Eurocodes — set how large these are assumed to be and how they combine. The engineer then chooses a **structural system**, analyses it to find internal forces, sizes members, and checks them.

Modern design typically uses **limit state design**: the structure must not reach an **ultimate limit state** (collapse, rupture, buckling — [[buckling]]) under factored-up loads, nor a **serviceability limit state** (excessive deflection, cracking or vibration — [[resonance]]) under ordinary use. Older **working stress design** kept calculated stresses below a fraction of material strength. Both build in a **factor of safety** to cover uncertainty in loads, materials, workmanship and theory itself.

## Key terms

- **Stress** — internal force per unit area, measured in pascals (N/m²); tensile, compressive or shear.
- **Strain** — change in length divided by original length; dimensionless.
- **Young's modulus** — the ratio of stress to strain in the elastic range; a measure of stiffness.
- **Yield strength** — the stress at which a material begins to deform permanently.
- **Bending moment** — the turning effect of loads at a section of a beam.
- **Second moment of area** — a geometric property of a cross-section measuring its resistance to bending.
- **Cantilever** — a beam fixed at one end and free at the other.
- **Statically determinate / indeterminate** — whether a structure's forces can be found by equilibrium alone, or also need compatibility.
- **Redundancy** — extra load paths so that failure of one member does not cause collapse.
- **Finite element method** — numerical analysis that divides a structure into small elements solved together.

## Criticisms and debates

**Theory versus judgement.** Engineers such as **Hardy Cross**, who devised the moment-distribution method (1930), warned that analysis can give a false sense of precision; the real behaviour of joints, foundations and materials never matches the model exactly. The historian **Henry Petroski** argues that structural failures often follow periods of confident success, when designers push a proven form beyond the experience on which it rested.

**Elegance and economy.** The Swiss engineer **Robert Maillart**'s thin concrete bridges, such as Salginatobel (1930), and the work of **Pier Luigi Nervi** and **Félix Candela**, argued that efficient structure and beauty go together; the engineer and scholar **David Billington** called this "structural art". Critics of computer-era design say software allows forms that are expressive but structurally wasteful.

**Carbon.** Cement and steel production together account for a large share of global industrial carbon emissions, so the profession now debates how to design with less material, reuse structures and adopt timber — including **cross-laminated timber** towers — in place of concrete.

## Legacy and why it matters now

The strength of materials is one of the foundations of all engineering: the same ideas size an aircraft spar, a hip implant, a wind turbine blade and a phone case. Its history shows how a field moves from craft to science without abandoning craft — every code still contains rules derived from experience. And its failures, from the Tay Bridge to Tacoma Narrows, shaped the idea of engineering as a discipline that learns in public from its mistakes ([[engineering-failure]]).

## Threads

- [[scientific-revolution]] — Galileo's *Two New Sciences* made the strength of materials one of the founding sciences of the scientific revolution.
- [[newtonian-mechanics]] — Statics is Newton's laws applied to bodies at rest: every structure is a problem of balanced forces.
- [[calculus]] — Beam deflection and buckling are differential equations, and Euler and the Bernoullis developed calculus partly through them.
- [[industrial-revolution]] — Iron and steel bridges, railway viaducts and factory frames were the structures of the Industrial Revolution.
- [[ancient-engineering]] — Arches, vaults and domes built by rule of thumb became the test cases for the first structural theories.
- [[roman-concrete]] — The Pantheon's unreinforced dome still challenges engineers to explain how masonry and concrete carry load in compression alone.
- [[gothic-architecture]] — Gothic builders used pointed arches and flying buttresses to channel thrust — structural engineering learned by experience.
