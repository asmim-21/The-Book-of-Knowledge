---
title: Packet switching and TCP/IP
summary: Chopping messages into addressed packets that find their own way — the design that made the internet robust and universal.
order: 1
---

**Packet switching** is the method of sending data by breaking it into small blocks called **packets**, each carrying the address of its destination, which travel independently across a network and are reassembled at the far end. **TCP/IP** is the family of protocols that uses packet switching to join many different networks into one internet.

## The old way: circuit switching

Telephone networks used **circuit switching**: a call reserved a dedicated path between two phones for its whole duration, even during silences. This was wasteful for computer traffic, which comes in short bursts, and fragile: if a link or exchange failed, the call dropped.

## Who invented it

- **Paul Baran** at the RAND Corporation in California (1960–64) studied how a communications network could survive a nuclear attack. He proposed a **distributed** mesh network in which messages were divided into "message blocks" and routed around damage by each node independently ("hot-potato routing").
- **Donald Davies** at the UK National Physical Laboratory, unaware of Baran, independently proposed the idea in 1965 to make computer networks efficient, and coined the word **packet**.

The ARPANET's designers, led by Larry Roberts, drew on both Baran and Davies. Popular accounts often say the ARPANET was built to survive nuclear war; its builders say its aim was sharing scarce computing resources between research centres, though Baran's work on survivability influenced its design.

## How TCP/IP works

Different networks used incompatible methods. **Vint Cerf** and **Bob Kahn**'s 1974 paper "A Protocol for Packet Network Intercommunication" proposed a common protocol with **gateways** (now routers) joining networks.

- **IP (Internet Protocol)** gives every device an address and moves packets on a **best-effort** basis: packets may be lost, duplicated or arrive out of order. The original IPv4 has about 4.3 billion addresses; **IPv6** has 2¹²⁸.
- **TCP (Transmission Control Protocol)** runs on the end computers. It numbers the packets, acknowledges receipt, resends lost ones, reassembles them in order and slows down when the network is congested — **congestion control**, added by **Van Jacobson** in 1988 after the internet suffered "congestion collapse" in 1986.

## A concrete example

When you load a web page, your computer's TCP splits the request into packets. Each may take a different path through dozens of routers, which consult **routing tables** built by protocols such as **BGP** (Border Gateway Protocol), and the replies are reassembled by TCP before the browser sees them — usually in a fraction of a second.

## Where it shows up today

Mobile phone networks, video calls and even modern telephone systems now run over IP. Cerf and Kahn received the 2004 Turing Award.

## Threads

- [[systems-thinking]] — Baran's distributed network was designed as a resilient system with no single point of failure.
- [[political-realism]] — Cold War fears of nuclear attack shaped research into survivable communication networks.
