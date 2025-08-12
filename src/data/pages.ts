export interface Page {
  id: number;
  title: string;
  type: 'cover' | 'toc' | 'content' | 'exercise' | 'conclusion';
  content: {
    subtitle?: string;
    text?: string[];
    examples?: string[];
    definitions?: { term: string; definition: string }[];
    interactive?: boolean;
    animation?: string;
    formula?: string;
    exercise?: {
      question: string;
      options?: string[];
      answer?: string;
      explanation?: string;
    };
  };
}

export const pages: Page[] = [
  {
    id: 1,
    title: "Set Theory Interactive",
    type: "cover",
    content: {
      subtitle: "A Complete Guide to Mathematical Sets",
      text: ["Welcome to an interactive journey through Set Theory", "Explore fundamental concepts with visual animations and examples"]
    }
  },
  {
    id: 2,
    title: "Table of Contents",
    type: "toc",
    content: {}
  },
  {
    id: 3,
    title: "Introduction to Sets",
    type: "content",
    content: {
      text: [
        "A set is a well-defined collection of distinct objects, called elements or members.",
        "Sets are fundamental to mathematics and form the foundation for many mathematical concepts.",
        "In this book, we'll explore sets through interactive examples and visual representations."
      ],
      examples: [
        "A = {1, 2, 3, 4, 5} - A set of natural numbers",
        "B = {a, e, i, o, u} - A set of vowels",
        "C = {red, blue, green} - A set of colors"
      ]
    }
  },
  {
    id: 4,
    title: "Set Notation",
    type: "content",
    content: {
      text: [
        "Sets are typically denoted by capital letters (A, B, C, etc.) and their elements are listed within curly braces.",
        "We use specific symbols to describe relationships between elements and sets."
      ],
      definitions: [
        { term: "∈", definition: "Element of (belongs to)" },
        { term: "∉", definition: "Not an element of" },
        { term: "⊆", definition: "Subset of" },
        { term: "⊊", definition: "Proper subset of" },
        { term: "∅ or {}", definition: "Empty set" }
      ]
    }
  },
  {
    id: 5,
    title: "Types of Sets",
    type: "content",
    content: {
      text: [
        "Sets can be classified into different types based on their properties and characteristics."
      ],
      definitions: [
        { term: "Finite Set", definition: "A set with a limited number of elements" },
        { term: "Infinite Set", definition: "A set with unlimited elements" },
        { term: "Empty Set", definition: "A set with no elements (∅)" },
        { term: "Universal Set", definition: "The set containing all elements under consideration (U)" },
        { term: "Singleton Set", definition: "A set with exactly one element" }
      ],
      examples: [
        "Finite: A = {1, 2, 3, 4, 5}",
        "Infinite: N = {1, 2, 3, 4, ...} (Natural numbers)",
        "Empty: ∅ = {}",
        "Singleton: S = {7}"
      ]
    }
  },
  {
    id: 6,
    title: "Set Builder Notation",
    type: "content",
    content: {
      text: [
        "Set builder notation is a method of specifying a set by stating the properties that its members must satisfy.",
        "The general form is: {x | condition on x}"
      ],
      examples: [
        "A = {x | x is a natural number less than 10}",
        "B = {x | x² < 25}",
        "C = {x | x is an even number between 1 and 20}"
      ],
      formula: "{x | P(x)} = {x such that P(x) is true}"
    }
  },
  {
    id: 7,
    title: "Venn Diagrams",
    type: "content",
    content: {
      text: [
        "Venn diagrams are visual representations of sets and their relationships.",
        "They use overlapping circles to show how sets intersect and relate to each other.",
        "The universal set is typically represented by a rectangle containing all circles."
      ],
      interactive: true,
      animation: "venn-basic"
    }
  },
  {
    id: 8,
    title: "Set Operations: Union",
    type: "content",
    content: {
      text: [
        "The union of two sets A and B is the set of all elements that are in A, or in B, or in both.",
        "It is denoted as A ∪ B."
      ],
      formula: "A ∪ B = {x | x ∈ A or x ∈ B}",
      examples: [
        "If A = {1, 2, 3} and B = {3, 4, 5}",
        "Then A ∪ B = {1, 2, 3, 4, 5}"
      ],
      interactive: true,
      animation: "union"
    }
  },
  {
    id: 9,
    title: "Set Operations: Intersection",
    type: "content",
    content: {
      text: [
        "The intersection of two sets A and B is the set of all elements that are common to both A and B.",
        "It is denoted as A ∩ B."
      ],
      formula: "A ∩ B = {x | x ∈ A and x ∈ B}",
      examples: [
        "If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}",
        "Then A ∩ B = {3, 4}"
      ],
      interactive: true,
      animation: "intersection"
    }
  },
  {
    id: 10,
    title: "Set Operations: Difference",
    type: "content",
    content: {
      text: [
        "The difference of two sets A and B is the set of elements that are in A but not in B.",
        "It is denoted as A - B or A \\ B."
      ],
      formula: "A - B = {x | x ∈ A and x ∉ B}",
      examples: [
        "If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}",
        "Then A - B = {1, 2}",
        "And B - A = {5, 6}"
      ],
      interactive: true,
      animation: "difference"
    }
  },
  {
    id: 11,
    title: "Set Operations: Complement",
    type: "content",
    content: {
      text: [
        "The complement of a set A is the set of all elements in the universal set U that are not in A.",
        "It is denoted as A' or Aᶜ."
      ],
      formula: "A' = {x | x ∈ U and x ∉ A}",
      examples: [
        "If U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10} and A = {2, 4, 6, 8}",
        "Then A' = {1, 3, 5, 7, 9, 10}"
      ],
      interactive: true,
      animation: "complement"
    }
  },
  {
    id: 12,
    title: "Properties of Set Operations",
    type: "content",
    content: {
      text: [
        "Set operations follow several important properties that are useful in solving problems."
      ],
      definitions: [
        { term: "Commutative Law", definition: "A ∪ B = B ∪ A, A ∩ B = B ∩ A" },
        { term: "Associative Law", definition: "(A ∪ B) ∪ C = A ∪ (B ∪ C)" },
        { term: "Distributive Law", definition: "A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)" },
        { term: "Identity Law", definition: "A ∪ ∅ = A, A ∩ U = A" },
        { term: "Complement Law", definition: "A ∪ A' = U, A ∩ A' = ∅" }
      ]
    }
  },
  {
    id: 13,
    title: "De Morgan's Laws",
    type: "content",
    content: {
      text: [
        "De Morgan's Laws are fundamental principles in set theory that relate unions, intersections, and complements."
      ],
      formula: "(A ∪ B)' = A' ∩ B' and (A ∩ B)' = A' ∪ B'",
      examples: [
        "The complement of a union equals the intersection of complements",
        "The complement of an intersection equals the union of complements"
      ],
      interactive: true,
      animation: "demorgan"
    }
  },
  {
    id: 14,
    title: "Subsets and Supersets",
    type: "content",
    content: {
      text: [
        "A set A is a subset of set B if every element of A is also an element of B.",
        "This relationship is denoted as A ⊆ B."
      ],
      definitions: [
        { term: "Subset (⊆)", definition: "A ⊆ B if x ∈ A implies x ∈ B" },
        { term: "Proper Subset (⊊)", definition: "A ⊊ B if A ⊆ B and A ≠ B" },
        { term: "Superset (⊇)", definition: "B ⊇ A if A ⊆ B" }
      ],
      examples: [
        "If A = {1, 2} and B = {1, 2, 3, 4}",
        "Then A ⊆ B (A is a subset of B)",
        "Also A ⊊ B (A is a proper subset of B)"
      ]
    }
  },
  {
    id: 15,
    title: "Power Sets",
    type: "content",
    content: {
      text: [
        "The power set of a set A is the set of all subsets of A, including the empty set and A itself.",
        "It is denoted as P(A) or 2ᴬ."
      ],
      formula: "If |A| = n, then |P(A)| = 2ⁿ",
      examples: [
        "If A = {1, 2}, then:",
        "P(A) = {∅, {1}, {2}, {1,2}}",
        "Notice that P(A) has 2² = 4 elements"
      ]
    }
  },
  {
    id: 16,
    title: "Cartesian Products",
    type: "content",
    content: {
      text: [
        "The Cartesian product of two sets A and B is the set of all ordered pairs (a, b) where a ∈ A and b ∈ B.",
        "It is denoted as A × B."
      ],
      formula: "A × B = {(a, b) | a ∈ A and b ∈ B}",
      examples: [
        "If A = {1, 2} and B = {x, y}",
        "Then A × B = {(1,x), (1,y), (2,x), (2,y)}",
        "|A × B| = |A| × |B| = 2 × 2 = 4"
      ]
    }
  },
  {
    id: 17,
    title: "Exercise: Basic Set Operations",
    type: "exercise",
    content: {
      exercise: {
        question: "Given A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}, what is A ∩ B?",
        options: [
          "{1, 2, 3}",
          "{4, 5}",
          "{6, 7}",
          "{1, 2, 3, 4, 5, 6, 7}"
        ],
        answer: "{4, 5}",
        explanation: "The intersection A ∩ B contains only elements that are in both sets A and B. The common elements are 4 and 5."
      }
    }
  },
  {
    id: 18,
    title: "Exercise: Set Complement",
    type: "exercise",
    content: {
      exercise: {
        question: "If U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10} and A = {2, 4, 6, 8, 10}, what is A'?",
        options: [
          "{1, 3, 5, 7, 9}",
          "{2, 4, 6, 8, 10}",
          "{1, 2, 3, 4, 5}",
          "∅"
        ],
        answer: "{1, 3, 5, 7, 9}",
        explanation: "The complement A' contains all elements in the universal set U that are not in A. These are the odd numbers from 1 to 9."
      }
    }
  },
  {
    id: 19,
    title: "Applications: Database Queries",
    type: "content",
    content: {
      text: [
        "Set theory has practical applications in computer science, particularly in database operations.",
        "SQL operations like JOIN, UNION, and INTERSECT are based on set theory principles."
      ],
      examples: [
        "UNION combines records from two tables (like set union)",
        "INTERSECT finds common records (like set intersection)",
        "EXCEPT finds records in one table but not another (like set difference)"
      ]
    }
  },
  {
    id: 20,
    title: "Applications: Probability Theory",
    type: "content",
    content: {
      text: [
        "Set theory forms the foundation of probability theory.",
        "Events in probability are represented as sets, and probability operations correspond to set operations."
      ],
      examples: [
        "Sample Space (S) = Universal Set",
        "Event A = Subset of Sample Space",
        "P(A ∪ B) = Probability of A or B occurring",
        "P(A ∩ B) = Probability of both A and B occurring"
      ]
    }
  },
  {
    id: 21,
    title: "Applications: Logic and Boolean Algebra",
    type: "content",
    content: {
      text: [
        "Set operations correspond directly to logical operations.",
        "This connection is fundamental in computer science and digital circuit design."
      ],
      definitions: [
        { term: "Union (∪)", definition: "Corresponds to OR operation" },
        { term: "Intersection (∩)", definition: "Corresponds to AND operation" },
        { term: "Complement (')", definition: "Corresponds to NOT operation" }
      ]
    }
  },
  {
    id: 22,
    title: "Advanced Topic: Infinite Sets",
    type: "content",
    content: {
      text: [
        "Infinite sets require special consideration in set theory.",
        "There are different 'sizes' of infinity, known as cardinalities."
      ],
      examples: [
        "ℕ = {1, 2, 3, 4, ...} (Natural numbers)",
        "ℤ = {..., -2, -1, 0, 1, 2, ...} (Integers)",
        "ℝ = Real numbers (uncountably infinite)"
      ],
      definitions: [
        { term: "Countably Infinite", definition: "Can be put in one-to-one correspondence with natural numbers" },
        { term: "Uncountably Infinite", definition: "Cannot be counted using natural numbers" }
      ]
    }
  },
  {
    id: 23,
    title: "Problem Solving Strategies",
    type: "content",
    content: {
      text: [
        "When solving set theory problems, these strategies can be helpful:",
        "1. Draw Venn diagrams to visualize relationships",
        "2. Use set builder notation to define sets precisely",
        "3. Apply set properties and laws systematically",
        "4. Check your answers using different approaches"
      ]
    }
  },
  {
    id: 24,
    title: "Exercise: Venn Diagram Analysis",
    type: "exercise",
    content: {
      exercise: {
        question: "In a survey of 100 students, 60 like pizza, 50 like burgers, and 30 like both. How many students like neither?",
        options: ["10", "20", "30", "40"],
        answer: "20",
        explanation: "Students who like pizza only: 60-30=30. Students who like burgers only: 50-30=20. Students who like both: 30. Total who like at least one: 30+20+30=80. Students who like neither: 100-80=20."
      }
    }
  },
  {
    id: 25,
    title: "Exercise: Power Set",
    type: "exercise",
    content: {
      exercise: {
        question: "How many elements are in the power set of A = {x, y, z}?",
        options: ["3", "6", "8", "9"],
        answer: "8",
        explanation: "The power set contains all possible subsets. For a set with n elements, the power set has 2ⁿ elements. Since |A| = 3, |P(A)| = 2³ = 8."
      }
    }
  },
  {
    id: 26,
    title: "Historical Perspective",
    type: "content",
    content: {
      text: [
        "Set theory was developed by Georg Cantor in the late 19th century.",
        "It revolutionized mathematics by providing a foundation for all mathematical concepts.",
        "Cantor's work on infinite sets led to profound insights about the nature of infinity."
      ],
      definitions: [
        { term: "Georg Cantor", definition: "German mathematician who founded set theory" },
        { term: "Russell's Paradox", definition: "A paradox that led to refinements in set theory" },
        { term: "Zermelo-Fraenkel", definition: "Modern axiomatic foundation for set theory" }
      ]
    }
  },
  {
    id: 27,
    title: "Summary: Key Concepts",
    type: "content",
    content: {
      text: [
        "Let's review the key concepts we've covered in this interactive journey through set theory."
      ],
      definitions: [
        { term: "Sets", definition: "Collections of distinct objects" },
        { term: "Operations", definition: "Union, intersection, difference, complement" },
        { term: "Relations", definition: "Subset, superset, equality" },
        { term: "Properties", definition: "Commutative, associative, distributive laws" },
        { term: "Applications", definition: "Logic, probability, computer science" }
      ]
    }
  },
  {
    id: 28,
    title: "Practice Problems",
    type: "content",
    content: {
      text: [
        "Here are some additional problems to test your understanding of set theory concepts."
      ],
      examples: [
        "1. If A = {1, 3, 5, 7} and B = {2, 3, 6, 7}, find A ∪ B and A ∩ B",
        "2. Given U = {1, 2, 3, 4, 5, 6}, A = {1, 2, 3}, find A'",
        "3. If |A| = 4, how many proper subsets does A have?",
        "4. Verify De Morgan's law: (A ∪ B)' = A' ∩ B' with specific sets"
      ]
    }
  },
  {
    id: 29,
    title: "Further Reading",
    type: "content",
    content: {
      text: [
        "To deepen your understanding of set theory and related topics, consider exploring these areas:"
      ],
      examples: [
        "• Advanced Set Theory: Ordinals, Cardinals, and the Axiom of Choice",
        "• Mathematical Logic: Propositional and predicate logic",
        "• Discrete Mathematics: Graph theory, combinatorics",
        "• Abstract Algebra: Groups, rings, and fields",
        "• Topology: Metric spaces and topological spaces",
        "• Real Analysis: Measure theory and integration"
      ]
    }
  },
  {
    id: 30,
    title: "Conclusion",
    type: "conclusion",
    content: {
      text: [
        "Congratulations! You've completed this interactive journey through Set Theory.",
        "Set theory provides the foundation for much of modern mathematics and has applications across science, engineering, and computer science.",
        "The visual and interactive approach helps build intuition for these abstract concepts.",
        "Continue practicing with real problems to strengthen your understanding."
      ]
    }
  }
];