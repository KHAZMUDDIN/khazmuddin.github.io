// Add, edit or remove projects here. The page renders whatever is in this array.
// Leave thumbnail, github or demo as '' to hide them. Featured projects appear first and larger.
export const projects = [
  {
    title: 'Benchmarking and Improving Agentic RAG for Complex STEM Question Answering',
    description:
      'Research focused on benchmarking and improving Agentic Retrieval-Augmented Generation systems for multi-step reasoning in complex STEM question answering.',
    category: 'AI Research | LLMs | RAG',
    tags: ['Agentic RAG', 'Multi-step Reasoning', 'STEM QA'],
    thumbnail: '', // e.g. 'projects/agentic-rag.jpg' (file goes in public/projects/)
    github: '',
    demo: '',
    featured: true,
  },
  {
    title: 'Hinglish-RAG',
    description:
      'A multilingual retrieval-augmented generation project exploring knowledge retrieval for English, Hindi, Urdu, and code-mixed queries.',
    category: 'NLP | Multilingual AI | RAG',
    tags: ['Multilingual Retrieval', 'Code-mixed Queries'],
    thumbnail: '',
    github: '',
    demo: '',
    featured: true,
  },
]
