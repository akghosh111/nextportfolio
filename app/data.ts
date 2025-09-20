type Project = {
  name: string
  description: string
  link: string
  video: string
  id: string
}

type Education = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Motion Primitives Pro',
    description:
      'Advanced components and templates to craft beautiful websites.',
    link: 'https://pro.motion-primitives.com/',
    video:
      'https://res.cloudinary.com/read-cv/video/upload/t_v_b/v1/1/profileItems/W2azTw5BVbMXfj7F53G92hMVIn32/newProfileItem/d898be8a-7037-4c71-af0c-8997239b050d.mp4?_a=DATAdtAAZAA0',
    id: 'project1',
  },
  {
    name: 'Motion Primitives',
    description: 'UI kit to make beautiful, animated interfaces.',
    link: 'https://motion-primitives.com/',
    video:
      'https://res.cloudinary.com/read-cv/video/upload/t_v_b/v1/1/profileItems/W2azTw5BVbMXfj7F53G92hMVIn32/XSfIvT7BUWbPRXhrbLed/ee6871c9-8400-49d2-8be9-e32675eabf7e.mp4?_a=DATAdtAAZAA0',
    id: 'project2',
  },
]

export const EDUCATION: Education[] = [
  {
    company: 'Vellore Institute of Technology',
    title: 'MCA Online',
    start: '2024',
    end: 'Present',
    link: '',
    id: 'edu1',
  },
  {
    company: 'North Bengal St. Xaviers College',
    title: 'BSc. Computer Science Honours',
    start: '2020',
    end: '2023',
    link: '',
    id: 'edu2',
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Why you should STOP asking for advice',
    description: 'literally what the title says ...',
    link: 'https://anukiranghosh.medium.com/why-you-should-stop-asking-for-advice-85721b1584c1',
    uid: 'blog-1',
  },
  {
    title: 'Accountability is highly underrated',
    description:
      'I believe accountability is the most important life skill or rather a trait a person should possess. Even though it is obvious, it is highly underrated.',
    link: 'https://anukiranghosh.medium.com/in-20-years-of-my-life-i-have-met-people-who-are-highly-accountable-people-who-lack-b977a7b41582',
    uid: 'blog-2',
  },
  {
    title: 'JavaScript - the interesting bits',
    description:
      'A peek into the inner working of JS',
    link: 'https://theanukiranghosh.medium.com/javascript-the-interesting-bits-part-1-2d875208af65',
    uid: 'blog-3',
  },
  {
    title: 'How I Built OpenAI’s Whisper API Before It Was Even Released',
    description: 'Whisper is a general-purpose speech recognition model trained on 680,000 hours of multilingual data. ...',
    link: 'https://anukiranghosh.medium.com/how-i-built-openais-whisper-api-before-it-was-even-released-e02312227aa',
    uid: 'blog-4',
  },
  {
    title: 'Winning the Inter-College Seminar at St. Joseph’s College, Darjeeling',
    description: 'Winning my 1st Inter-College event',
    link: 'https://anukiranghosh.medium.com/winning-the-inter-college-seminar-at-st-josephs-college-darjeeling-4cc178407a21',
    uid: 'blog-5',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/akghosh111',
  },
  {
    label: 'Twitter',
    link: 'https://twitter.com/anukiranghosh',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/anukiranghosh',
  },
  {
    label: 'Instagram',
    link: 'https://www.instagram.com/anukiranghosh',
  },
]

export const EMAIL = 'admin@anukiranghosh.com'
