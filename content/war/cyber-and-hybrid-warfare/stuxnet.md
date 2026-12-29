---
title: Stuxnet
summary: The computer worm that secretly wrecked Iranian nuclear centrifuges — the first cyberweapon known to cause physical destruction.
order: 1
---

In June 2010, a small antivirus company in Belarus, VirusBlokAda, found a strange piece of malicious software on a computer in Iran. It was unusually large and sophisticated, and soon researchers at the security firm **Symantec** and the German industrial control systems expert **Ralph Langner** realised that it was something new: a cyberweapon designed to physically sabotage industrial machinery. It was named **Stuxnet**.

Stuxnet was designed to attack a very specific target: the **Natanz** uranium enrichment facility in Iran, where thousands of gas **centrifuges** spun at enormous speeds to enrich uranium — material that could be used for nuclear power or, at high enrichment, for nuclear weapons. The centrifuges were controlled by **programmable logic controllers** (PLCs) made by the German company Siemens, which were not connected to the internet. So Stuxnet was designed to spread through **USB drives** and local networks, probably introduced into Natanz through infected devices carried in by contractors.

Once inside, Stuxnet looked for exactly the right configuration of Siemens equipment. If it found it, it quietly took control of the centrifuges, periodically changing their rotation speeds — speeding them up far beyond normal and then slowing them down — to cause stress, damage and failure, while sending **fake normal readings** back to the control room, so operators saw nothing wrong. Iranian engineers saw centrifuges breaking but couldn't work out why. Analysts estimated that around a thousand of Natanz's centrifuges were damaged or replaced in late 2009 and early 2010.

Stuxnet was astonishingly sophisticated. It used **four** previously unknown "**zero-day**" vulnerabilities in Microsoft Windows — an extraordinary number, since each was valuable — and was signed with stolen digital certificates from two Taiwanese hardware companies to appear legitimate. Its development must have required huge resources, detailed knowledge of the Natanz plant and its equipment, and probably a replica of the centrifuge cascade for testing.

No government has officially admitted responsibility. But in 2012, the *New York Times* journalist David Sanger reported that Stuxnet was part of a covert programme code-named "**Olympic Games**", begun under President George W. Bush and accelerated under President Barack Obama, developed by the US **National Security Agency** together with **Israel**, as a way of slowing Iran's nuclear programme without resorting to air strikes. A programming error appears to have allowed the worm to escape from Natanz and spread to computers around the world, which is how it was discovered.

Stuxnet's significance was enormous. It showed that code could cause **physical destruction**, crossing a threshold that some compared to the first use of atomic weapons. It demonstrated that even "air-gapped" systems, disconnected from the internet, could be attacked. It also showed the risks of cyberweapons: once released, they can spread uncontrollably, and other states and criminals can study and copy them. Iran responded by building up its own offensive cyber capabilities. The story was told in Kim Zetter's book *Countdown to Zero Day* (2014) and Alex Gibney's documentary *Zero Days* (2016).

## Threads

- [[nuclear-deterrence]] — Stuxnet was an attempt to slow nuclear proliferation without open war.
- [[feedback-loops]] — Stuxnet sabotaged the control loop itself, feeding operators false readings while machines failed.
