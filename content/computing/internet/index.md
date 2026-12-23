---
title: The internet & the Web
summary: How packet switching, open protocols, the World Wide Web and cryptography connected billions of people — and created the platform age.
order: 10
---

The **internet** is a global network of networks: billions of devices exchanging data using a shared set of rules called **protocols**, above all **TCP/IP**. The **World Wide Web** is one service that runs on top of it — a system of linked documents and applications accessed through browsers. Together, along with email, messaging, streaming and the cloud, they form the most extensive machine humans have ever built, and they have transformed commerce, politics, science, friendship and culture within a single lifetime. Around two-thirds of the world's population now uses the internet, according to the International Telecommunication Union.

## Who and when

Long-distance communication networks predate computers: optical semaphore systems in revolutionary France (Claude Chappe, 1790s), the electrical **telegraph** (from the 1830s–40s, with the first lasting transatlantic cable in 1866) and the telephone (1876). The Victorian telegraph has been called the first internet, as in Tom Standage's book *The Victorian Internet* (1998). The **Overland Telegraph Line**, completed in 1872 from Adelaide to Darwin, connected Australia to the world by cable.

The computer internet grew from three developments of the 1960s:

- **Packet switching** — **Paul Baran** at the RAND Corporation (from 1960–64) and **Donald Davies** at Britain's National Physical Laboratory (1965, who coined the word "packet") independently proposed breaking messages into small blocks routed separately across a network (see [[packet-switching]]).
- **The ARPANET** — funded by the US Defense Department's Advanced Research Projects Agency (ARPA), inspired by **J. C. R. Licklider**'s vision of an "Intergalactic Computer Network", and managed by **Larry Roberts**. Its first message was sent on 29 October 1969 from UCLA to the Stanford Research Institute; the system crashed after two letters, so the first word transmitted was "LO".
- **Internetworking** — French researcher **Louis Pouzin**'s **CYCLADES** network (early 1970s) pioneered the idea that hosts, not the network, should ensure reliable delivery. **Vint Cerf** and **Bob Kahn** built on this in their 1974 design for **TCP**, later split into TCP and IP. The ARPANET switched to TCP/IP on 1 January 1983, often called the birthday of the internet.

**Ray Tomlinson** sent the first network email in 1971 and chose the **@** sign to separate user from host. The **Domain Name System** (Paul Mockapetris, 1983) replaced numeric addresses with names like *example.com*. Australia joined the internet through **AARNet** (the Australian Academic and Research Network) in 1989.

In March 1989, **Tim Berners-Lee**, a British physicist at **CERN** in Geneva, proposed an information system based on **hypertext**. With **Robert Cailliau**, he built the first web server, browser and pages by the end of 1990, defining **HTML**, **HTTP** and the **URL** (see [[world-wide-web]]). CERN placed the web software in the public domain in April 1993; the same year the **Mosaic** browser, from the University of Illinois, made the web graphical and popular. Commercial restrictions on the internet were lifted in the early 1990s, and the dot-com boom (and 2000 bust), search engines, social media, smartphones (the iPhone, 2007) and cloud computing followed.

## The core idea: an open, layered design

The internet's genius is its **layered architecture** and its **end-to-end principle** (formulated by Jerome Saltzer, David Reed and David Clark in 1981): keep the network simple and put intelligence at the edges.

- **Physical and link layers** — copper, fibre-optic cables, radio (Wi-Fi, mobile networks) and satellites carry bits.
- **Internet layer (IP)** — every device has an **IP address**, and **routers** forward packets towards their destination, each making a local decision.
- **Transport layer** — **TCP** ensures packets arrive complete and in order, resending lost ones; **UDP** sends fast but unreliable packets for video calls and games.
- **Application layer** — the web (HTTP), email (SMTP), file transfer, streaming and countless other services.

Because IP does not care what runs on top or what runs underneath, it became the "narrow waist" of an hourglass: any application over any network. Protocols are developed in the open by the **Internet Engineering Task Force (IETF)**, whose ethos, in David Clark's 1992 phrase, was rough consensus and running code. Names and numbers are coordinated by **ICANN**.

## Key examples and developments

- **Undersea cables** — the great majority of intercontinental internet traffic travels through fibre-optic cables on the sea floor.
- **Search** — from early directories to Google (1998), whose PageRank algorithm made the web navigable.
- **Encryption** — public-key cryptography and **HTTPS** make online banking and private messaging possible (see [[cryptography]]).
- **Platforms and social media** — Facebook (2004), YouTube (2005), Twitter (2006), WeChat (2011) and TikTok (2016 in China as Douyin, international 2017) turned the web into a few giant platforms (see [[platforms]]).
- **Mobile internet** — in much of Africa and Asia, people went online first on mobile phones; Kenya's **M-Pesa** (2007) mobile-money service became a global model.
- **Cloud computing** — Amazon Web Services (2006) and its rivals rent computing power over the network, hosting much of the internet in vast data centres.
- **Alternative paths** — not every country followed the American model. France's **Minitel** (launched nationally in 1982) put videotex terminals in millions of homes for directories, banking and chat a decade before the web; Chile's Cybersyn and the Soviet OGAS proposal imagined national computer networks for planning; and India's government-built **Unified Payments Interface** (UPI, 2016) shows how public digital infrastructure can be built as an open protocol that private apps plug into.
- **Wikipedia and peer production** — the free encyclopedia (2001), written by volunteers in over 300 languages, showed that the internet could support large-scale collaboration without markets or managers, a pattern the legal scholar Yochai Benkler called **commons-based peer production**.

## Key terms

- **Protocol** — an agreed set of rules for communication.
- **Packet** — a small block of data with an address header.
- **TCP/IP** — the core protocols of the internet.
- **Router** — a device that forwards packets between networks.
- **IP address / DNS** — numeric addresses and the system that maps names to them.
- **Bandwidth / latency** — how much data a link carries per second versus how long data takes to arrive.
- **Net neutrality** — the principle that internet providers should treat all traffic equally.
- **Network effect** — a service becomes more valuable as more people use it.
- **Digital divide** — unequal access to the internet and digital skills.

## Criticisms and debates

The early internet was celebrated as decentralised, democratic and beyond the reach of governments, as in John Perry Barlow's 1996 "Declaration of the Independence of Cyberspace". That optimism has faded. Critics point to **surveillance** by governments and corporations; **concentration** of power in a few platforms; **misinformation** and polarisation; **cybercrime** and state hacking; and the fragmentation of the network into national zones — China's "**Great Firewall**", Russia's "sovereign internet" law (2019) and frequent government-ordered **internet shutdowns**, many in India, during protests. The **digital divide** persists between and within countries. Meanwhile, debates over **net neutrality**, content moderation and the liability of platforms for what users post (such as Section 230 of the US Communications Decency Act, 1996) remain unresolved. Australia's 2024 law setting a minimum age of 16 for social media accounts, in force from December 2025, is one of the most closely watched experiments in platform regulation.

## Legacy and why it matters now

The internet made information nearly free to copy and send, collapsing distance and transforming every industry that deals in information — news, music, retail, banking, education. It made possible collaborative projects such as Wikipedia and open-source software, global social movements and remote work, and it supplied the vast datasets on which modern AI is trained. How it is governed — open or closed, public or private, global or national — is one of the defining political questions of the century.

## Threads

- [[democracy]] — The internet was hailed as a democratising force, but platforms, misinformation and surveillance now test democratic institutions.
- [[industrial-revolution]] — The telegraph and undersea cables of the industrial age were the first global communication networks.
- [[symbolic-interactionism]] — Online identities, likes and follows are new arenas for the symbolic interactions through which people construct the self.
- [[systems-thinking]] — The internet is a vast decentralised system whose behaviour emerges from local routing decisions, a case study for systems thinking.
- [[physics]] — The web was invented at CERN so that physicists could share research across institutions.
- [[open-source-software]] — Open protocols and open-source servers built the internet's core infrastructure.
