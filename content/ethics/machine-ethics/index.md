---
title: Machine ethics
summary: Can machines be moral, and how do we make them behave well? From Asimov's laws and self-driving cars to Robodebt, killer robots and AI moral status.
order: 8
---

## Ethics for machines

**Machine ethics** asks how to build machines — robots, algorithms and artificial intelligence systems — that behave ethically, and what ethical questions their use raises. It overlaps with **AI ethics**, the broader study of the ethical, social and political impacts of AI (covered in the Computing chapter), and **AI safety**, the effort to make powerful AI systems reliably do what we intend. The term "machine ethics" was popularised in the mid-2000s by researchers such as Michael Anderson and Susan Leigh Anderson, but the concerns are older: the mathematician **Norbert Wiener**, founder of cybernetics, warned in *The Human Use of Human Beings* (1950) that machines able to learn and make decisions would force us to be very sure that the purposes we put into them are the purposes we really desire. As AI systems make or shape decisions about loans, jobs, medical diagnoses, parole, welfare payments, what news we see and, in war, whom to target, these questions have moved from science fiction into everyday life.

## Asimov's three laws

The most famous attempt to give robots a moral code came from fiction. In the short story "Runaround" (1942), the science-fiction writer **Isaac Asimov** set out his **Three Laws of Robotics**: a robot may not injure a human being or, through inaction, allow a human being to come to harm; a robot must obey the orders given it by human beings, except where they conflict with the First Law; and a robot must protect its own existence, as long as this doesn't conflict with the first two. Asimov later added a "Zeroth Law" putting humanity as a whole first. Many of his stories are about how the laws go wrong — through ambiguity, conflicts and unforeseen situations — illustrating why simple rules are not enough.

## Can machines be moral agents?

The philosopher **James Moor** (2006) distinguished four kinds of "ethical agent":

- **Ethical impact agents**: machines whose use has ethical effects, whether intended or not — almost any technology.
- **Implicit ethical agents**: machines designed to avoid unethical outcomes, such as an aircraft autopilot built with safety constraints, or an ATM that dispenses the right amount.
- **Explicit ethical agents**: machines that represent ethical principles and reason about them to decide what to do.
- **Full ethical agents**: beings with consciousness, intentionality and free will, which can make moral judgements and be held responsible — as adult humans are. Whether any machine could be one is deeply contested.

Designers have explored two broad approaches, set out by Wendell Wallach and Colin Allen in *Moral Machines* (2009). **Top-down** approaches program explicit ethical rules or theories into the machine (for example, utilitarian calculations or Kantian constraints). **Bottom-up** approaches let the machine **learn** ethical behaviour from examples, feedback and experience, as children do. Modern large language models are trained largely bottom-up, on human text and human feedback, combined with written principles — methods such as **reinforcement learning from human feedback** and Anthropic's "constitutional AI", in which a model is trained to critique and revise its own outputs against a set of principles.

## The value alignment problem

The central problem, as the computer scientist **Stuart Russell** argues in *Human Compatible* (2019), is **value alignment**: ensuring that AI systems pursue goals that are genuinely aligned with human values. A machine that relentlessly optimises a badly specified goal can produce disastrous results — as in the mythical King Midas, who asked that everything he touched turn to gold. Human values are complex, often unspoken, inconsistent and contested, and they vary between people and cultures. Whose values should machines be aligned with?

## When automated decisions go wrong

Machine ethics is not just about future superintelligence. Automated systems are already causing real harm:

- **Algorithmic bias**: in 2016, the journalism organisation ProPublica reported that COMPAS, a risk-assessment algorithm used in US courts, was almost twice as likely to falsely flag Black defendants as future criminals as white defendants. In 2018, Amazon scrapped an experimental hiring tool that had taught itself to downgrade CVs containing the word "women's".
- **Robodebt**: in Australia, the government's automated debt recovery scheme (2015–2019) used an averaging method to calculate that hundreds of thousands of welfare recipients had been overpaid and sent them debt notices, reversing the burden of proof onto individuals. The method was unlawful. The scheme caused great distress and was linked to suicides, and the government agreed in 2020 to a class-action settlement worth about A$1.2 billion, mostly in refunded and wiped debts. The 2023 **Royal Commission** called it a "crude and cruel mechanism".
- **Opacity**: many machine learning systems are "**black boxes**", making it hard for those affected to understand or challenge decisions — prompting demands for **explainability** and a "right to an explanation".

## Machines that care

Robots and AI are increasingly used in **care**: for older people, children and people with disabilities. In Japan, with one of the world's oldest populations, robots such as **Paro**, a furry baby harp seal that responds to touch and voice, have been used in nursing homes since the 2000s to comfort people with dementia; studies suggest it can reduce agitation and loneliness. Chatbots offer companionship and mental health support. Ethicists such as Amanda and Noel Sharkey, and the psychologist **Sherry Turkle** in *Alone Together* (2011), have warned that such machines risk deceiving vulnerable people into thinking they are cared for, replacing human contact rather than supplementing it, and reducing care to a technical service. Others reply that, carefully used, they can relieve loneliness and support overstretched human carers.

## Data, privacy and power

Much of modern AI runs on vast quantities of **personal data**, often collected without meaningful consent — what the scholar **Shoshana Zuboff** has called "**surveillance capitalism**". **Facial recognition** technology raises particular concerns: studies by Joy Buolamwini and Timnit Gebru in 2018 found that commercial systems misidentified darker-skinned women far more often than lighter-skinned men, and several cities, starting with San Francisco in 2019, banned its use by police. Regulators in Europe and Australia have found that the company Clearview AI breached privacy laws by scraping billions of photos from the internet to build its face-search database. Machine ethics thus connects to older questions of political ethics: who holds power, who is watched, and who gets to decide.

## Machine moral status

As AI systems become more sophisticated, a further question arises: could they ever deserve **moral consideration** themselves? If an AI system were sentient, or had interests or preferences, it might be wrong to harm it, delete it or force it to work. Most researchers think today's systems are not conscious, but there is genuine uncertainty about future ones, and some philosophers argue we should take the possibility seriously before it arises. Conversely, people form emotional attachments to chatbots — as Joseph Weizenbaum discovered in the 1960s when users confided in his simple program ELIZA — raising questions about manipulation, dependence and the ethics of designing machines that seem to care.

## Governing AI

Governments and organisations have produced many sets of AI principles — the Asilomar AI Principles (2017), the OECD AI Principles (2019), UNESCO's Recommendation on the Ethics of Artificial Intelligence (2021) — commonly emphasising transparency, fairness, privacy, accountability, safety and human oversight. The European Union's **AI Act** (2024) became the first comprehensive AI law, classifying systems by risk and banning some uses, such as social scoring by governments. Critics warn that ethics principles without enforcement can become "**ethics washing**".

## Threads

- [[ai-ethics]] — Machine ethics is one part of the wider field of AI ethics.
- [[ai-safety]] — The value alignment problem is the heart of AI safety research.
- [[algorithmic-bias]] — Biased algorithms show how machines can absorb and amplify human injustice.
- [[rlhf-and-alignment]] — Reinforcement learning from human feedback is one way of teaching machines human values.
- [[turing-test]] — Turing's test asked whether machines could think; machine ethics asks whether they could be good.
- [[large-language-models]] — Large language models raise new questions about machine values and behaviour.
