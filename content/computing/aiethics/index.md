---
title: AI ethics & bias
summary: Fairness, bias, accountability and values in machines that make decisions about people.
order: 7
---

**AI ethics** studies the moral questions raised by computing systems that make or shape decisions about people: who gets hired, policed, diagnosed, insured or shown which news. It asks whether these systems are **fair**, whether their decisions can be **explained** and **contested**, who is **accountable** when they go wrong, how they affect **privacy** and **power**, and — as systems grow more capable — how to keep them **safe** and aligned with human values. It brings together computer scientists, philosophers, lawyers, sociologists, policymakers and the communities affected.

## Who and when

Ethical worries about computing are as old as the field. **Norbert Wiener**'s *The Human Use of Human Beings* (1950) warned that automation could devalue human labour and that machines making decisions might pursue goals we had not truly intended. **Joseph Weizenbaum**, horrified that people confided in his simple ELIZA program and that psychiatrists proposed automating therapy, argued in *Computer Power and Human Reason* (1976) that some decisions should never be delegated to computers, whatever their abilities. Science fiction contributed **Isaac Asimov**'s **Three Laws of Robotics** (1942), whose stories mostly showed how such rules break down. In the 1980s and 90s, **computer ethics** developed as a field, with work by James Moor, Deborah Johnson and the Polish-born philosopher **Krystyna Górniak-Kocikowska**, and the Therac-25 radiation overdoses (1985–87) became a classic case study in software responsibility.

The modern field took shape in the 2010s, as machine learning moved into consequential decisions. Key moments include:

- **2016** — ProPublica's investigation of the **COMPAS** risk-assessment tool used in US courts (see [[comp-ethics-bias]]); Cathy O'Neil's *Weapons of Math Destruction*.
- **2018** — **Joy Buolamwini** and **Timnit Gebru**'s **Gender Shades** study of facial analysis; Safiya Umoja Noble's *Algorithms of Oppression*; the **Cambridge Analytica** scandal over Facebook data; Europe's **General Data Protection Regulation (GDPR)** takes effect.
- **2019** — Ruha Benjamin's *Race After Technology* describes the "New Jim Code"; a study in *Science* by Ziad Obermeyer and colleagues finds racial bias in a widely used US health-care algorithm.
- **2020–21** — the departures of Timnit Gebru and Margaret Mitchell from Google after a dispute over the "Stochastic Parrots" paper make the politics of AI ethics research headline news; UNESCO adopts its **Recommendation on the Ethics of Artificial Intelligence** (2021).
- **2023** — the Australian **Royal Commission into the Robodebt Scheme** reports; hundreds of AI researchers sign a one-sentence statement that mitigating extinction risk from AI should be a global priority; the UK hosts the first **AI Safety Summit** at Bletchley Park.
- **2024** — the European Union's **AI Act** enters into force, the first comprehensive AI law.

## The core questions

- **Bias and discrimination** — systems trained on historical data reproduce and can amplify historical injustice (see [[comp-ethics-bias]]).
- **Fairness** — what it would even mean for an algorithm to be fair, given that different mathematical definitions conflict (see [[comp-ethics-fairness]]).
- **Transparency and explainability** — whether people affected by automated decisions can understand and challenge them. GDPR gives people rights concerning solely automated decisions with significant effects, and researchers have developed **explainable AI (XAI)** methods such as LIME and SHAP.
- **Accountability** — who is responsible when an AI system causes harm: the developer, the deployer, the user? Scholars speak of a **responsibility gap**.
- **Privacy and surveillance** — data collection, facial recognition and prediction of personal traits (see [[comp-ethics-privacy]]).
- **Labour and power** — automation of jobs, the hidden workforce of data labellers, and the concentration of AI capability in a few companies and states.
- **Safety and alignment** — preventing accidents, misuse and the loss of human control over very capable systems (see [[comp-ethics-safety]]).
- **Autonomous weapons** — whether machines should ever select and attack targets without meaningful human control, debated at the United Nations since 2014.

## How it is approached: frameworks

AI ethics draws on several moral traditions:

- **Consequentialist** approaches weigh benefits and harms — the language of risk assessment, often applied to self-driving cars and medical AI.
- **Deontological** approaches stress rights and duties: respect for autonomy, dignity, consent and non-discrimination, as in human rights law.
- **Virtue ethics** asks what kind of character designers and institutions should have, and what kind of people technology makes us; Shannon Vallor's *Technology and the Virtues* (2016) draws on Aristotle, Confucius and Buddhism.
- **Relational and non-Western** approaches challenge the individualism of much Western ethics. Sabelo Mhlambi (2020) argued for an AI ethics grounded in the southern African philosophy of **Ubuntu**, in which personhood is constituted through relationships with others. **Indigenous data sovereignty** movements, such as Te Mana Raraunga in Aotearoa New Zealand and the **CARE principles** (Collective benefit, Authority to control, Responsibility, Ethics), assert communities' rights over data about them. Confucian ethics has been invoked in Chinese discussions of AI harmony and role-based responsibility.

Since around 2016, hundreds of organisations have published AI principles — the **Asilomar AI Principles** (2017), the OECD AI Principles (2019), corporate charters — converging on themes of transparency, fairness, non-maleficence, responsibility and privacy, as a 2019 survey by Anna Jobin, Marcello Ienca and Effy Vayena found.

## Key examples

- **Robodebt (Australia, 2016–19)** — an automated debt-recovery scheme that averaged annual income data across fortnights to accuse welfare recipients of being overpaid, reversing the onus of proof. Hundreds of thousands of debts were raised, many wrongly. A class-action settlement approved by the Federal Court in 2021 and the Royal Commission's 2023 report, which called the scheme crude, cruel and unlawful, made it a global example of the harm of automated government decision-making.
- **The Dutch childcare benefits scandal** — tax authorities wrongly accused thousands of families of fraud, partly through risk-scoring that weighed dual nationality; the government resigned in January 2021.
- **Amazon's recruiting tool** — an experimental system that, according to Reuters in 2018, learned to downgrade CVs mentioning "women's", and was abandoned.
- **Wrongful arrests from facial recognition** — the 2020 case of Robert Williams in Detroit was the first widely reported US example of a person wrongly arrested after a facial recognition match.

## Key terms

- **Algorithmic bias** — systematic errors that disadvantage particular groups.
- **Proxy variable** — a seemingly neutral input (postcode, name) that correlates with a protected attribute such as race.
- **Explainability** — the ability to give reasons for a model's output.
- **Human in the loop** — keeping a person involved in automated decisions.
- **Automation bias** — the tendency to over-trust automated outputs.
- **Algorithmic impact assessment** — evaluating a system's risks before deployment.
- **Risk-based regulation** — rules scaled to a system's potential for harm, as in the EU AI Act.
- **Ethics washing** — publishing principles to deflect regulation without changing practice.

## Criticisms and debates

Critics argue that much corporate AI ethics is **ethics washing**, producing principles without enforcement. There is a lively and sometimes bitter debate between researchers focused on **present harms** — bias, surveillance, labour exploitation — and those focused on **long-term catastrophic risks** from advanced AI; many now argue the two agendas are complementary. Others warn that "fairness" fixes can legitimise systems that should not be built at all, and that technical solutions cannot replace political choices about policing, welfare and work. Meanwhile, some argue that over-regulation could slow beneficial innovation or entrench incumbents able to afford compliance.

## Legacy and why it matters now

As AI systems shape decisions in welfare, policing, hiring, health and warfare, the questions of AI ethics have moved from seminar rooms to parliaments and courts. The field has given us new vocabulary, new laws and new auditing practices — and has made it harder to pretend that technology is neutral. Its central lesson is old: tools carry the values of those who make and use them.

## Threads

- [[rawls]] — Rawls's veil of ignorance is often proposed as a test for fair algorithms that no one would reject without knowing their place.
- [[aristotle-virtue]] — Virtue-ethics approaches ask what kind of character technology cultivates in its designers and users.
- [[weber]] — Weber's iron cage of bureaucratic rationality anticipates the impersonal power of automated decision-making.
- [[democracy]] — Algorithmic feeds, deepfakes and microtargeting raise questions about informed public debate and fair elections.
- [[comp-cyber-feedback]] — Predictive policing can create feedback loops, sending officers where past arrests were made and generating more arrests there.
