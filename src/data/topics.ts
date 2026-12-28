export const groups = ["Basics", "Core", "Advanced"] as const

export interface Topic {
  slug: string
  name: string
  group: (typeof groups)[number]
  about: string
  signs: string[]
}

export const topics: Topic[] = [
  {
    slug: "prefix-sums",
    name: "Prefix sums",
    group: "Basics",
    about: "Store running totals, or only the changes, and answer questions about whole ranges in one step.",
    signs: ["Many questions about the sum of a range", "Many ranges are added before the first question", "Neighbouring answers are almost equal"],
  },
  {
    slug: "hashing",
    name: "Hashing",
    group: "Basics",
    about: "Remember what you have seen, so that one lookup replaces a whole loop.",
    signs: ["You count pairs, and each item needs one exact partner", "You ask whether something has appeared before", "Only a small part of each value matters"],
  },
  {
    slug: "two-pointers",
    name: "Two pointers",
    group: "Basics",
    about: "Move two ends in one direction only, and cover every useful stretch in a single pass.",
    signs: ["You want the shortest or longest stretch with a property", "Growing a stretch only helps, and shrinking it only hurts", "The array is sorted and you look for pairs"],
  },
  {
    slug: "linked-lists",
    name: "Linked lists",
    group: "Basics",
    about: "Follow pointers from item to item, and use speed or order in place of extra memory.",
    signs: ["Every item points to exactly one next item", "You need to find a loop or the middle", "The limits on memory are strict"],
  },
  {
    slug: "stacks",
    name: "Stacks",
    group: "Basics",
    about: "Keep only the items that can still matter, with the newest on top.",
    signs: ["You ask for the next larger or smaller item", "A new item makes older ones useless", "Things open and close in pairs"],
  },
  {
    slug: "queues",
    name: "Queues",
    group: "Basics",
    about: "Let new items in at the back and old ones out at the front, and keep only those that can still win.",
    signs: ["A window of fixed or changing size slides along", "You need the largest or smallest item of that window", "What came first has to leave first"],
  },
  {
    slug: "bits",
    name: "Bits",
    group: "Basics",
    about: "Look at each bit on its own, because bits do not get in each other's way.",
    signs: ["XOR, AND or OR over many pairs", "Yes or no facts packed into one number", "You count something for all pairs, bit by bit"],
  },
  {
    slug: "heaps",
    name: "Heaps",
    group: "Core",
    about: "Keep the smallest or largest item on top while other items come and go.",
    signs: ["You take the best item again and again", "Items keep arriving, and you need an answer after each one", "You want the middle or a fixed share of a growing list"],
  },
  {
    slug: "binary-search",
    name: "Binary search",
    group: "Core",
    about: "Guess the answer, check the guess, and throw away half of what is left.",
    signs: ["You want the smallest value that works, or the largest", "If one value works, everything beyond it works", "Checking a guess is much easier than finding the answer"],
  },
  {
    slug: "greedy",
    name: "Greedy",
    group: "Core",
    about: "Make the choice that a swap argument proves safe, and never look back.",
    signs: ["You choose an order", "Swapping two neighbours changes only their own cost", "The limits allow sorting and not much more"],
  },
  {
    slug: "dynamic-programming",
    name: "Dynamic programming",
    group: "Core",
    about: "Sum up the past in a small state, and keep the best result for each state.",
    signs: ["You make a choice at every step", "Different pasts lead to the same future", "You want the best total or the number of ways"],
  },
  {
    slug: "graphs",
    name: "Graphs",
    group: "Core",
    about: "Turn places and moves into points and edges, then search in the right order.",
    signs: ["A grid, a map or a network", "You want the fewest steps or the lowest cost", "States connect to other states by moves"],
  },
  {
    slug: "shortest-paths",
    name: "Shortest paths",
    group: "Core",
    about: "Always continue from the cheapest place you have reached, and no price has to be paid twice.",
    signs: ["Roads have different prices or lengths", "You want the lowest total cost between two places", "A special rule can be used once or a few times"],
  },
  {
    slug: "trees",
    name: "Trees",
    group: "Core",
    about: "Solve each branch on its own, then combine the answers at the point where they meet.",
    signs: ["Everything is connected, and there are no loops", "Every item has one parent", "There is exactly one path between any two points"],
  },
  {
    slug: "strings",
    name: "Strings",
    group: "Core",
    about: "Reuse earlier comparisons to match text against itself or against a pattern.",
    signs: ["You look for a pattern, a repeat or a mirror", "The string is long, and comparing from scratch is too slow", "Beginnings and endings matter"],
  },
  {
    slug: "number-theory",
    name: "Number theory",
    group: "Core",
    about: "Use divisors, primes and remainders to skip almost all of the work.",
    signs: ["Something happens at every i-th place", "The question is about divisors or multiples", "You need an answer for every number up to a million"],
  },
  {
    slug: "backtracking",
    name: "Backtracking",
    group: "Core",
    about: "Build an answer step by step, and turn back as soon as it cannot become good.",
    signs: ["The limits are tiny, but there is no clever formula", "You place, split or arrange a few items", "Many half-finished answers look the same or are already too bad"],
  },
  {
    slug: "union-find",
    name: "Union-find",
    group: "Advanced",
    about: "Merge groups almost for free, and ask at any time whether two things belong together.",
    signs: ["Groups only merge", "Groups split, but you know all the cuts in advance", "You ask whether two things are connected"],
  },
  {
    slug: "fenwick-trees",
    name: "Fenwick trees",
    group: "Advanced",
    about: "Change single values and ask for running totals, both in a few steps.",
    signs: ["Sums over a list that keeps changing", "You count smaller or larger items so far", "Updates and questions are mixed"],
  },
  {
    slug: "segment-trees",
    name: "Segment trees",
    group: "Advanced",
    about: "Store an answer for every half, quarter and eighth, so that one change repairs only a few of them.",
    signs: ["Values change, and you ask about ranges", "The answers of two halves combine into the answer of the whole", "A Fenwick tree is not enough, because the answer is not a sum"],
  },
  {
    slug: "tries",
    name: "Tries",
    group: "Advanced",
    about: "Store words or numbers digit by digit, and share every common beginning.",
    signs: ["Many words or numbers with common beginnings", "You build the best partner one digit at a time", "XOR and the largest result"],
  },
  {
    slug: "bitmask-dp",
    name: "Bitmask DP",
    group: "Advanced",
    about: "Store a whole set in one integer, and find the best result for every set.",
    signs: ["The limit is about 20 or lower", "Only the set of used things matters, not their order", "You assign, pair or visit everything once"],
  },
  {
    slug: "fast-powers",
    name: "Fast powers",
    group: "Advanced",
    about: "Repeat the same step a billion billion times by squaring it.",
    signs: ["A limit such as 10^18", "Each value is a fixed sum of the values before", "The same change happens again and again"],
  },
  {
    slug: "matching",
    name: "Matching",
    group: "Advanced",
    about: "Pair up two groups, and improve the plan along chains of small moves.",
    signs: ["People and tasks, with a list of who fits what", "You want as many pairs as possible", "An early choice can block a better one later"],
  },
  {
    slug: "network-flow",
    name: "Network flow",
    group: "Advanced",
    about: "Send as much as possible through a network, and find where it is cheapest to cut.",
    signs: ["Every connection has a limit or a price", "You ask how much can pass at the same time", "Two places must be separated for the lowest price"],
  },
  {
    slug: "games",
    name: "Games",
    group: "Advanced",
    about: "Work out which positions win, starting from the end of the game.",
    signs: ["Two players take turns and both play perfectly", "Whoever cannot move loses", "The game splits into parts that do not touch"],
  },
  {
    slug: "geometry",
    name: "Geometry",
    group: "Advanced",
    about: "Answer questions about points and lines with whole numbers and one small formula.",
    signs: ["Points with coordinates", "You ask whether a path turns left or right", "You want the outline or the area of a shape"],
  },
]

export const topicBySlug = new Map(topics.map((topic) => [topic.slug, topic]))
