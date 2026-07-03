import { AptitudeCategory, CodingProblem, InterviewExperience, CompanyPrep } from './types';

export const mockAptitudeCategories: AptitudeCategory[] = [
  {
    id: 'quantitative',
    title: 'Quantitative Aptitude',
    description: 'Master numerical ability, arithmetic, and problem solving equations.',
    difficulty: 'Medium',
    questionCount: 5,
    questions: [
      {
        id: 'quant-1',
        category: 'quantitative',
        question: 'A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?',
        options: ['120 meters', '150 meters', '180 meters', '324 meters'],
        correctAnswer: 1,
        explanation: 'Speed = 60 km/hr = 60 * (5/18) m/s = 50/3 m/s. Length of Train = Speed * Time = (50/3) * 9 = 150 meters.'
      },
      {
        id: 'quant-2',
        category: 'quantitative',
        question: 'A sum of money at simple interest amounts to Rs. 815 in 3 years and to Rs. 854 in 4 years. What is the sum?',
        options: ['Rs. 650', 'Rs. 690', 'Rs. 698', 'Rs. 700'],
        correctAnswer: 2,
        explanation: 'Simple Interest for 1 year = 854 - 815 = Rs. 39. Interest for 3 years = 39 * 3 = Rs. 117. Sum = 815 - 117 = Rs. 698.'
      },
      {
        id: 'quant-3',
        category: 'quantitative',
        question: 'Two pipes A and B can fill a tank in 20 and 30 minutes respectively. If both pipes are opened together, the time taken to fill the tank is:',
        options: ['10 minutes', '12 minutes', '15 minutes', '25 minutes'],
        correctAnswer: 1,
        explanation: 'Part filled by A in 1 min = 1/20. Part filled by B in 1 min = 1/30. Combined work in 1 min = 1/20 + 1/30 = 5/60 = 1/12. So, it takes 12 minutes.'
      }
    ]
  },
  {
    id: 'logical',
    title: 'Logical Reasoning',
    description: 'Sharpen your pattern recognition, logical deduction, and spatial skills.',
    difficulty: 'Medium',
    questionCount: 3,
    questions: [
      {
        id: 'logic-1',
        category: 'logical',
        question: 'Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?',
        options: ['1/3', '1/8', '2/8', '1/16'],
        correctAnswer: 1,
        explanation: 'This is a simple division series; each number is one-half of the previous number. 1/4 divided by 2 is 1/8.'
      },
      {
        id: 'logic-2',
        category: 'logical',
        question: 'If Friend is coded as HUMJTK, how is CANDLE written in that code?',
        options: ['EDRIRL', 'DCQHQK', 'ESJFME', 'FYOBOC'],
        correctAnswer: 0,
        explanation: 'Each letter is shifted by +2 positions in the alphabet. C(+2)=E, A(+2)=D, N(+2)=R, D(+2)=I, L(+2)=R, E(+2)=L. Thus, EDRIRL.'
      }
    ]
  },
  {
    id: 'verbal',
    title: 'Verbal Ability',
    description: 'Enhance your vocabulary, reading comprehension, and grammar rules.',
    difficulty: 'Easy',
    questionCount: 3,
    questions: [
      {
        id: 'verbal-1',
        category: 'verbal',
        question: 'Choose the word which is most nearly OPPOSITE in meaning to the word "PRODIGAL":',
        options: ['Frugal', 'Extravagant', 'Wasteful', 'Generous'],
        correctAnswer: 0,
        explanation: 'Prodigal means spending money or resources freely and recklessly; wasteful. Frugal means sparing or economical with regard to money or food.'
      },
      {
        id: 'verbal-2',
        category: 'verbal',
        question: 'Identify the grammatically correct sentence:',
        options: [
          'Neither the teacher nor the students was present.',
          'Neither the teacher nor the students were present.',
          'Neither the teacher or the students were present.',
          'Either the teacher nor the students were present.'
        ],
        correctAnswer: 1,
        explanation: 'When using "neither... nor", the verb agrees with the closer subject. "Students" is plural, so "were" is correct.'
      }
    ]
  },
  {
    id: 'data',
    title: 'Data Interpretation',
    description: 'Learn to analyze tables, pie charts, line graphs, and bar charts.',
    difficulty: 'Hard',
    questionCount: 2,
    questions: [
      {
        id: 'data-1',
        category: 'data',
        question: 'If the total sales of a company in 2025 was $200,000 and the sales of Product A constituted 35%, what was the sales amount of Product A?',
        options: ['$50,000', '$65,000', '$70,000', '$75,000'],
        correctAnswer: 2,
        explanation: 'Product A Sales = 35% of $200,000 = 0.35 * 200,000 = $70,000.'
      }
    ]
  }
];

export const mockCodingProblems: CodingProblem[] = [
  {
    id: 'easy-reverse',
    language: 'Python',
    title: 'Reverse a String',
    difficulty: 'Easy',
    description: 'Write a function that takes a string as input and returns the string reversed.',
    constraints: 'String length <= 1000',
    inputFormat: 'A single string S.',
    outputFormat: 'The reversed string.',
    sampleInput: 'hello',
    sampleOutput: 'olleh',
    template: 'def reverse_string(s):\n    # Write your code here\n    pass',
    testCases: [
      { input: 'hello', output: 'olleh' },
      { input: 'world', output: 'dlrow' }
    ]
  },
  {
    id: 'easy-two-sum',
    language: 'JavaScript',
    title: 'Two Sum',
    difficulty: 'Easy',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    constraints: '2 <= nums.length <= 10^4',
    inputFormat: 'An array nums and a target integer.',
    outputFormat: 'Array of two indices.',
    sampleInput: '[2, 7, 11, 15], 9',
    sampleOutput: '[0, 1]',
    template: 'function twoSum(nums, target) {\n    // Write your code here\n    return [];\n}',
    testCases: [
      { input: '[2, 7, 11, 15], 9', output: '[0, 1]' },
      { input: '[3, 2, 4], 6', output: '[1, 2]' }
    ]
  },
  {
    id: 'medium-palindrome',
    language: 'Java',
    title: 'Longest Palindromic Substring',
    difficulty: 'Medium',
    description: 'Given a string s, return the longest palindromic substring in s.',
    constraints: '1 <= s.length <= 1000',
    inputFormat: 'A single string s.',
    outputFormat: 'The longest palindrome.',
    sampleInput: 'babad',
    sampleOutput: 'bab',
    template: 'public class Solution {\n    public String longestPalindrome(String s) {\n        // Write your code here\n        return "";\n    }\n}',
    testCases: [
      { input: 'babad', output: 'bab' },
      { input: 'cbbd', output: 'bb' }
    ]
  },
  {
    id: 'hard-binary',
    language: 'C++',
    title: 'Binary Tree Maximum Path Sum',
    difficulty: 'Hard',
    description: 'Find the maximum path sum in a binary tree. A path is defined as any sequence of nodes from some starting node to any node in the tree along the parent-child connections.',
    constraints: 'The number of nodes in the tree is in the range [1, 3 * 10^4]',
    inputFormat: 'Serialized root node [1,2,3]',
    outputFormat: 'Integer representing maximum path sum.',
    sampleInput: '[1,2,3]',
    sampleOutput: '6',
    template: '#include <iostream>\nusing namespace std;\n\nint maxPathSum(TreeNode* root) {\n    // Write your code here\n    return 0;\n}',
    testCases: [
      { input: '[1,2,3]', output: '6' },
      { input: '[-10,9,20,null,null,15,7]', output: '42' }
    ]
  },
  {
    id: 'easy-fizzbuzz',
    language: 'C',
    title: 'FizzBuzz Classic',
    difficulty: 'Easy',
    description: 'Print numbers from 1 to N. But for multiples of three print "Fizz" and for multiples of five print "Buzz". For numbers which are multiples of both print "FizzBuzz".',
    constraints: '1 <= N <= 100',
    inputFormat: 'An integer N.',
    outputFormat: 'List of numbers or strings.',
    sampleInput: '15',
    sampleOutput: '1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz',
    template: '#include <stdio.h>\n\nvoid fizzbuzz(int n) {\n    // Write your code here\n}',
    testCases: [
      { input: '5', output: '1, 2, Fizz, 4, Buzz' },
      { input: '3', output: '1, 2, Fizz' }
    ]
  }
];

export const mockInterviewExperiences: InterviewExperience[] = [
  {
    id: 'exp-1',
    company: 'TCS',
    role: 'Systems Engineer (Digital)',
    studentName: 'Aarav Mehta',
    batch: 'Class of 2025',
    difficulty: 'Medium',
    verdict: 'Selected',
    experience: 'The TCS Digital selection comprises an online National Qualifier Test (NQT) followed by a technical and HR interview. The written test had advanced aptitude and two coding questions (one on Array manipulation, one on Dynamic Programming). The Technical Interview focused deeply on DBMS, Operating Systems, and Python questions.',
    rounds: [
      { name: 'Round 1: Online NQT', details: 'Aptitude, Verbal, Logical, and 2 Coding Questions. Duration: 180 mins.' },
      { name: 'Round 2: Technical Interview', details: 'Focused on final year projects, SQL joins, normalization, differences between Python list and tuple, and coding a Fibonacci series.' },
      { name: 'Round 3: HR Interview', details: 'Standard situational questions, discussion about shifting locations, and project achievements.' }
    ],
    tips: [
      'Focus heavily on SQL commands and DBMS concepts.',
      'Practice writing clean code on a whiteboard or text editor without IDE suggestions.'
    ]
  },
  {
    id: 'exp-2',
    company: 'Amazon',
    role: 'Software Development Engineer (SDE-1)',
    studentName: 'Priya Sharma',
    batch: 'Class of 2025',
    difficulty: 'Hard',
    verdict: 'Selected',
    experience: 'Amazon\'s interview was highly rigorous. It started with an Online Assessment containing 2 LeetCode Medium-Hard questions and an explanation of their time complexities. The subsequent rounds were three virtual technical interviews emphasizing DSA, System Design concepts, and Amazon Leadership Principles.',
    rounds: [
      { name: 'Round 1: Online Assessment', details: 'Passed all test cases for sliding window and graph-based questions.' },
      { name: 'Round 2: Technical (DSA 1)', details: 'Design a LRU Cache. Explain the time complexities and why a Doubly Linked List is used with a Hash Map.' },
      { name: 'Round 3: Technical (DSA 2)', details: 'Graph traversal problem (Rotting Oranges variation) and tree node ancestor query.' },
      { name: 'Round 4: Bar Raiser & HR', details: 'Deep discussion on Amazon Leadership Principles like Customer Obsession and Ownership, alongside resume project deep dives.' }
    ],
    tips: [
      'Master Amazon Leadership Principles — weave them into your resume project stories.',
      'Solve plenty of Tree, Graph, and Dynamic Programming problems.'
    ]
  },
  {
    id: 'exp-3',
    company: 'Infosys',
    role: 'Specialist Programmer',
    studentName: 'Rohan Deshmukh',
    batch: 'Class of 2024',
    difficulty: 'Medium',
    verdict: 'Selected',
    experience: 'Secured placement through the InfyTQ certification program. The coding questions were of high quality, requiring solid graph theory and greedy algorithms.',
    rounds: [
      { name: 'Round 1: Coding Qualification', details: 'Three algorithmic questions of medium-to-hard difficulty.' },
      { name: 'Round 2: Technical + HR', details: 'Asked to explain the logic of the code from Round 1, followed by questions on cloud computing, Java threads, and memory management.' }
    ],
    tips: [
      'Be clear on your algorithmic complexity analyses.',
      'Infosys values candidates who know multiple programming paradigms.'
    ]
  },
  {
    id: 'exp-4',
    company: 'Cognizant',
    role: 'GenC Next Developer',
    studentName: 'Neha Nair',
    batch: 'Class of 2025',
    difficulty: 'Medium',
    verdict: 'Selected',
    experience: 'The recruitment process had a heavy emphasis on full-stack web development and database queries. The interviews were conversational and friendly.',
    rounds: [
      { name: 'Round 1: Cognitive & Tech Assessment', details: 'Multiple-choice questions on web development, SQL, and logical aptitude.' },
      { name: 'Round 2: Case Study Interview', details: 'Presented a real-world problem and was asked to design a schema and draft basic API endpoints.' }
    ],
    tips: [
      'Brush up on fundamental REST API guidelines.',
      'SQL Join queries and Group By concepts are highly tested.'
    ]
  },
  {
    id: 'exp-5',
    company: 'Accenture',
    role: 'Advanced App Engineering Associate',
    studentName: 'Vikram Sen',
    batch: 'Class of 2025',
    difficulty: 'Easy',
    verdict: 'Selected',
    experience: 'Accenture had a smooth assessment process starting with a Cognitive & Technical assessment, followed by a Coding Round, a Communication Assessment, and a HR Interview.',
    rounds: [
      { name: 'Round 1: Cognitive Assessment', details: '90 minutes covering verbal, analytical reasoning, and MS Office basics.' },
      { name: 'Round 2: Coding Assessment', details: '2 standard questions on Array and String manip.' },
      { name: 'Round 3: Communication Assessment', details: 'Automated speaking and listening assessment.' }
    ],
    tips: [
      'Ensure good verbal and written communication skills.',
      'Basic array manipulation in C++/Java is sufficient to crack the coding round.'
    ]
  }
];

export const mockCompanyPreps: CompanyPrep[] = [
  {
    id: 'google',
    name: 'Google',
    logo: 'G',
    description: 'Renowned for testing raw problem-solving capability, data structures, and computer science fundamentals.',
    selectionProcess: ['Online Coding Challenge', '3-4 Technical Interviews (DSA)', 'Googliness & Leadership Interview'],
    aptitudeRound: 'Usually no separate aptitude round; logical reasoning is tested directly via high-level coding algorithms.',
    technicalRound: 'Extremely rigorous DSA questions focusing on graphs, trees, dynamic programming, sorting, and custom memory constraints.',
    hrRound: 'Googliness round testing cultural alignment, problem solving under ambiguity, and collaboration skills.',
    faq: [
      { question: 'What is the primary criteria for Google selection?', answer: 'Excellent hold on Data Structures and Algorithms with clean, bug-free implementation and code modularity.' },
      { question: 'Is competitive programming necessary?', answer: 'While not mandatory, it significantly helps in clear thinking and fast problem-solving.' }
    ],
    importantTopics: ['Graphs (DFS/BFS, Dijkstra)', 'Dynamic Programming', 'Tries and Segment Trees', 'Recursion & Backtracking']
  },
  {
    id: 'amazon',
    name: 'Amazon',
    logo: 'A',
    description: 'High emphasis on coding agility, memory optimization, and strict evaluation against Leadership Principles.',
    selectionProcess: ['Online Assessment (OA)', 'Technical DSA Round 1', 'Technical DSA Round 2', 'Bar Raiser Interview'],
    aptitudeRound: 'Aptitude is evaluated in the OA alongside coding, focusing on work style, logic, and analytical speed.',
    technicalRound: 'Expect questions regarding linked lists, hash tables, system scalability, and tree algorithms.',
    hrRound: 'Integrated into all rounds via Leadership Principles questions (e.g., Describe a time you disagreed with a colleague).',
    faq: [
      { question: 'What is the Bar Raiser round?', answer: 'An interview by an independent evaluator to ensure the candidate raises the average bar of excellence at Amazon.' }
    ],
    importantTopics: ['Trees & Graphs', 'Heap & Priority Queue', 'Sliding Window / Two Pointer', 'Amazon Leadership Principles']
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    logo: 'M',
    description: 'Focuses on clean software engineering design, algorithms, and real-world system architecture.',
    selectionProcess: ['Online Written Test', '2-3 DSA & System Design Rounds', 'AA (As appropriate) Interview'],
    aptitudeRound: 'Rarely contains separate quantitative exams; general analytical reasoning is part of coding logic checks.',
    technicalRound: 'Low-level design (LLD), object-oriented design, linked lists, system efficiency calculations, and pointer operations.',
    hrRound: 'Conversational round discussing growth mindset, alignment with Microsoft culture, and candidate aspirations.',
    faq: [
      { question: 'Should I prepare System Design for Microsoft SDE-1?', answer: 'Yes, basic Object-Oriented Design (OOD) and Low-Level Design (LLD) concepts are frequently asked.' }
    ],
    importantTopics: ['Linked Lists & Arrays', 'Binary Trees & BSTs', 'Object Oriented Programming', 'Low-Level Design']
  },
  {
    id: 'tcs',
    name: 'TCS (Tata Consultancy Services)',
    logo: 'T',
    description: 'One of the largest recruiters offering Ninja (Standard) and Digital (Advanced) roles through NQT.',
    selectionProcess: ['National Qualifier Test (NQT)', 'Technical Interview', 'HR & MR Interview'],
    aptitudeRound: 'Highly structured quantitative, verbal, and logical sections in NQT. Time-bound sections.',
    technicalRound: 'Basic coding problems, OOPs concepts, DBMS queries, basic networking, and C language pointer basics.',
    hrRound: 'Verification of documents, standard behavioral questions, and willingness to relocate.',
    faq: [
      { question: 'What is the difference between TCS Ninja and TCS Digital?', answer: 'Digital offers a higher package and focuses on advanced coding, machine learning, and cloud, whereas Ninja is standard development/support.' }
    ],
    importantTopics: ['Percentage, Profit & Loss', 'SQL Joins & Commands', 'OOPs Concepts', 'String & Array coding']
  },
  {
    id: 'zoho',
    name: 'Zoho',
    logo: 'Z',
    description: 'Unique hiring style with heavy focus on clean problem solving, building things from scratch, and core development.',
    selectionProcess: ['Round 1: Written Code & Aptitude', 'Round 2: Complex Programming', 'Round 3: Advanced App Development (Build from scratch)', 'Round 4: Technical & General HR'],
    aptitudeRound: 'Contains basic logic puzzles, arithmetic reasoning, and general programming flow output checks.',
    technicalRound: 'You will be asked to build complete working features from scratch without external libraries (e.g., custom JSON parser or a calendar planner).',
    hrRound: 'Discussing personal interests, adaptability, passion for code, and compensation.',
    faq: [
      { question: 'Does Zoho require resumes and college degrees?', answer: 'Zoho places extreme emphasis on skill over degrees. Their coding round is the absolute deciding factor.' }
    ],
    importantTopics: ['Recursion & Matrix problems', 'Custom Algorithm development', 'Data Structure implementation', 'Basic System Architecture']
  },
  {
    id: 'infosys',
    name: 'Infosys',
    logo: 'I',
    description: 'Recruits through HackWithInfy, InfyTQ, and on-campus drives for System Engineer and Specialist Programmer positions.',
    selectionProcess: ['Online Assessment', 'Technical Round', 'HR Round'],
    aptitudeRound: 'Online assessment covers critical thinking, verbal, pseudo-code analysis, and numerical puzzles.',
    technicalRound: 'Focuses on database architecture, web technologies, software development life cycle (SDLC), and data structures.',
    hrRound: 'Standard personality check, educational background validation, and career goals discussion.',
    faq: [
      { question: 'What is Specialist Programmer?', answer: 'An advanced technical role requiring expertise in complex algorithms, data warehousing, and system performance tuning.' }
    ],
    importantTopics: ['Data Structures (Stacks, Queues)', 'Relational Databases (DBMS)', 'Java or Python programming', 'Software Engineering principles']
  }
];

export const mockFaqs = [
  {
    question: 'How do I start preparing for my campus placements?',
    answer: 'Begin with three key areas: 1) Master one programming language (C++, Java, or Python) along with core Data Structures & Algorithms. 2) Practice quantitative and logical reasoning aptitude questions daily. 3) Build 2-3 solid project items for your resume.'
  },
  {
    question: 'What coding level is expected for product-based vs service-based companies?',
    answer: 'Product-based companies (Google, Amazon, Zoho) expect a deep understanding of DSA, equivalent to LeetCode Medium/Hard levels. Service-based companies (TCS, Infosys, Wipro, Cognizant) usually expect LeetCode Easy level coding, with a higher emphasis on basic programming patterns and core CS subjects (OOPs, SQL, DBMS).'
  },
  {
    question: 'How should I format my resume for placement drives?',
    answer: 'Keep it strictly single-page. Highlight your Education, Technical Skills, Projects with descriptions detailing the technologies used, and Certifications. Use our built-in Resume Builder to get a clean, standard, printable format immediately!'
  },
  {
    question: 'Is simple interest, time & work, and speed-distance important for aptitude rounds?',
    answer: 'Yes! These topics make up more than 60% of the quantitative aptitude section in recruitment assessments like TCS NQT, AMCAT, and CoCubes.'
  }
];
