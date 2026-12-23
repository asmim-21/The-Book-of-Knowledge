---
title: Sorting, searching and divide and conquer
summary: The classic algorithms for putting things in order and finding them again, and the strategy of splitting problems in half.
order: 3
---

**Sorting** — arranging items in order — and **searching** — finding an item — are the most studied problems in computing, because almost every other task depends on them. Knuth devoted an entire volume of *The Art of Computer Programming* (Volume 3, 1973) to them. They are also the classic showcase for **divide and conquer**, the strategy of breaking a problem into smaller copies of itself.

## Searching

**Linear search** checks every item and takes O(*n*) time. **Binary search** works on a sorted list: compare the target with the middle item, discard the half that cannot contain it, and repeat. Each step halves the problem, so a sorted list of a billion names needs about thirty comparisons. The idea is ancient — dictionaries and indexes rely on it — but writing it correctly is notoriously tricky; Jon Bentley reported in *Programming Pearls* (1986) that most professional programmers he tested got it wrong, and a subtle overflow bug lurked for years in widely used library versions. **Hash tables**, developed at IBM in the 1950s, go further, finding items in roughly constant time by computing where they should be stored.

## Sorting

- **Bubble sort** and **insertion sort** — simple, O(*n*²), fine for small lists.
- **Merge sort** — split the list in half, sort each half recursively, and merge the two sorted halves. Described by **John von Neumann** in 1945, it reliably takes O(*n* log *n*).
- **Quicksort** — invented by **Tony Hoare** in 1959, while he was a visiting student in Moscow working on machine translation and needed to sort words; published in 1961. Pick a **pivot**, split the list into items smaller and larger than it, and recurse. It averages O(*n* log *n*) and is very fast in practice, though a bad pivot can make it quadratic.
- **Timsort** — designed by Tim Peters for Python in 2002, it combines merge sort and insertion sort to exploit runs of already-ordered data, and was adopted by Java and Android.

A beautiful result proves that any sort based on comparing pairs must make about *n* log₂ *n* comparisons in the worst case, so merge sort is essentially optimal. Non-comparison methods such as **radix sort** — descended from Herman Hollerith's punched-card machines — can beat this bound for special kinds of data.

## Divide and conquer beyond sorting

The same strategy powers the **fast Fourier transform**, which makes digital audio, image compression and mobile signals practical, and **Karatsuba multiplication** (1960), which showed — to Andrey Kolmogorov's surprise — that large numbers can be multiplied faster than the schoolbook method.

## Threads

- [[graphs]] — Graph algorithms such as Dijkstra's rely on efficient sorting structures like priority queues.
- [[industrial-revolution]] — Hollerith's punched-card tabulators, ancestors of radix sort, were products of industrial-age data processing and founded IBM.
- [[electromagnetism]] — The fast Fourier transform, a divide-and-conquer algorithm, is how electronics analyse electromagnetic signals.
