export const profile = {
  name: 'Raj Nayabhari',
  headline: 'Python & Data Engineering',
  location: 'Bhaktapur, Nepal',
  email: 'nayabhari97@gmail.com',
  phone: '+977 9808467134',
  website: 'https://rajnayabhari.com.np',
  github: 'https://github.com/rajnayabhari',
  linkedin: 'https://www.linkedin.com/in/rajnayabhari/',
  summary:
    'BCA graduate from Samriddhi College (Tribhuvan University) with a Data Science certification from Broadway Infosys. Focused on Python development, SQL data workflows, Flask backends, and maintainable web systems. Seeking Data Engineering and Python roles.',

  skills: [
    {
      category: 'Data & Python',
      items: ['Python', 'SQL & Relational Databases', 'Pandas & Data Analysis'],
    },
    {
      category: 'Backend & Web',
      items: ['Flask', 'Semantic HTML & CSS', 'Astro & Technical SEO'],
    },
    {
      category: 'Tools & Deployment',
      items: ['Git & GitHub', 'Cloudflare', 'Linux Fundamentals'],
    },
  ],

  education: [
    {
      institution: 'Samriddhi College (Tribhuvan University)',
      credential: 'Bachelor of Computer Applications (BCA)',
      tag: 'Degree',
      details:
        'Completed undergraduate coursework covering programming fundamentals, database management systems, software engineering, and web application development.',
    },
    {
      institution: 'Broadway Infosys',
      credential: 'Data Science Certification',
      tag: 'Certification',
      details:
        'Hands-on training in Python data workflows, exploratory data analysis, data cleaning, statistical fundamentals, and introductory machine learning concepts.',
    },
  ],

  // Add completed projects here later—they will automatically appear on your CV
  projects: /** @type {{ name: string; stack: string; summary: string }[]} */ ([]),
};