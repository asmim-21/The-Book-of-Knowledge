---
title: Graphs and shortest paths
summary: Networks of nodes and links, from Euler's bridges to Dijkstra's routes and Google's PageRank.
order: 4
---

A **graph** in computing is not a chart but a **network**: a set of **nodes** (or vertices) joined by **edges** (or links). Cities and roads, people and friendships, web pages and hyperlinks, proteins and their interactions, all form graphs. **Graph algorithms** answer questions about them: what is the shortest route, is everything connected, which nodes matter most?

## Origins

Graph theory began in 1736 when **Leonhard Euler** solved the puzzle of the **Seven Bridges of Königsberg**: could a walker cross each of the city's seven bridges exactly once? Euler abstracted the city into four land masses joined by lines and proved it impossible, because a route crossing every edge once requires at most two nodes with an odd number of edges. In the nineteenth century **William Rowan Hamilton** posed the related problem of visiting every node exactly once, which turns out to be NP-complete.

## How shortest paths work

In 1956 the Dutch computer scientist **Edsger Dijkstra**, reportedly in about twenty minutes while sitting at a café in Amsterdam, designed an algorithm to find the shortest route between two cities; he published it in 1959. **Dijkstra's algorithm** keeps a set of "settled" nodes whose shortest distance is known. At each step it picks the unsettled node with the smallest tentative distance, settles it, and updates the distances of its neighbours. With a priority queue, it runs in roughly O(*E* log *V*) time for *E* edges and *V* nodes. The **A\* algorithm** (Hart, Nilsson and Raphael, 1968) speeds this up with a heuristic estimate of the remaining distance and is used in video games and robotics. Modern map apps add preprocessing to answer continental-scale queries in milliseconds.

## Other classic problems

- **Breadth-first** and **depth-first search** — systematically exploring a graph.
- **Minimum spanning trees** — the cheapest way to connect every node. **Otakar Borůvka** devised the first algorithm in 1926 to plan an efficient electricity network for Moravia; Kruskal and Prim followed in the 1950s.
- **PageRank** — Larry Page and Sergey Brin (1998) ranked web pages by imagining a random surfer clicking links; a page is important if important pages link to it. It is a calculation of the principal eigenvector of the web's link graph.

## Where it shows up today

Graphs model social networks, epidemics, supply chains, electricity grids and the internet itself. **Graph neural networks** apply deep learning to molecules and recommendation systems, and "six degrees of separation" studies use graph algorithms to measure how small the world really is.

## Threads

- [[packet-switching]] — Internet routers use shortest-path algorithms to forward packets across the network.
- [[functionalism]] — Social network analysis models societies as graphs of relationships, extending structural views of social life.
- [[ecology]] — Food webs are graphs, and ecologists use network algorithms to study how ecosystems hold together.
