---
title: Cryptography and public keys
summary: From Caesar's shifts and al-Kindi's frequency analysis to Enigma, RSA and the mathematics that secures the internet.
order: 3
---

**Cryptography** is the art and science of protecting information by transforming it so that only intended recipients can read it. **Cryptanalysis** is the art of breaking such protection. Once the preserve of diplomats and spies, cryptography now secures every online payment, password and private message, thanks largely to the invention of **public-key cryptography** in the 1970s.

## A short history

- **Classical ciphers** — the **Caesar cipher** shifted each letter a fixed number of places; the Spartan *scytale* wrapped a strip around a rod.
- **Frequency analysis** — the ninth-century Arab philosopher **al-Kindi**, in Baghdad, wrote the earliest known description of breaking substitution ciphers by counting how often each letter appears.
- **Polyalphabetic ciphers** — Alberti (1460s) and the **Vigenère cipher** changed the substitution as they went.
- **Machines** — Germany's **Enigma** used rotating wheels to change the substitution with every keystroke. Polish mathematicians led by **Marian Rejewski** broke early versions in 1932; Turing's team at Bletchley Park extended their attack.

## The key distribution problem and its solution

Traditional (**symmetric**) ciphers use the same secret key to encrypt and decrypt, so the parties must first share the key securely — impossible for strangers on the internet. In 1976 **Whitfield Diffie** and **Martin Hellman** published "New Directions in Cryptography", describing **Diffie–Hellman key exchange**, by which two parties can agree a shared secret over a public channel. In 1977 **Ron Rivest**, **Adi Shamir** and **Leonard Adleman** at MIT devised **RSA**, a full **public-key** system.

It later emerged that **James Ellis**, **Clifford Cocks** and **Malcolm Williamson** at Britain's GCHQ had discovered equivalent ideas between 1969 and 1974; their work was kept secret until 1997.

## How public-key cryptography works

Each person has two mathematically linked keys: a **public key**, which anyone may use to encrypt a message to them, and a **private key**, which only they hold, to decrypt it. RSA's security rests on a **one-way function**: multiplying two large primes is easy, but recovering them from their product appears infeasibly hard. Public-key methods also allow **digital signatures**.

## A concrete example

When your browser shows a padlock, it is using **TLS**: public-key cryptography to agree a session key and verify the website's **certificate**, then fast symmetric encryption (such as **AES**, designed by Belgian cryptographers) for the data itself.

## Debates

Governments have repeatedly sought **backdoors** for law enforcement; cryptographers argue that a backdoor for one is a weakness for all. Cryptography also underlies **Bitcoin** (2008). Large quantum computers would break RSA, prompting the shift to **post-quantum** algorithms.

## Threads

- [[islamic-golden-age]] — Al-Kindi's frequency analysis, written in ninth-century Baghdad, is the oldest known method of codebreaking.
- [[mathematics]] — Number theory, once considered the purest and most useless mathematics, became the foundation of internet security.
