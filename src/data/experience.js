// Jerry's experience, in order. Each chapter's id is the anchor the homepage icons link to.

export const CHAPTERS = [
  {
    id: 'st-anthonys',
    icon: 'sass',
    label: "St. Anthony's",
    title: "St. Anthony's Secondary School",
    when: '2011 – 2019',
    moments: [
      {
        when: '2016',
        text: ["I graduated salutatorian from the high school section of St. Anthony's Secondary School."],
      },
      {
        when: '2018',
        text: [
          'Two years later, I graduated valedictorian from the A-level section.',
          'That same year I became the national chess champion of Antigua and Barbuda and represented my country at the Batumi Chess Olympiad.',
        ],
      },
      {
        when: '2018 to 2019',
        text: [
          "I took a gap year and taught at the same school I had just graduated from. I also ran the school's chess club.",
          'In the classroom, I noticed students looking to me for inspiration and shaping parts of their personality around mine. It shook me. I was still trying to find myself, and being a guide for kids barely younger than me made me realize how little I knew who I was. I was doing the same thing they were: looking at the people around me to figure out who I wanted to be.',
          'So I decided to study somewhere I could meet as many different personalities as possible, and find myself.',
        ],
      },
    ],
  },
  {
    id: 'nyu',
    icon: 'nyu',
    label: 'NYU',
    title: 'NYU',
    when: '2019 – 2023',
    moments: [
      {
        when: 'Freshman year',
        text: ['I came to NYU to study Computer Engineering.'],
      },
      {
        when: 'Sophomore year',
        text: ['I put my teaching experience to work and became a TA for General Engineering, a course for freshmen.'],
      },
      {
        when: 'Junior year',
        text: ['I switched courses and became a TA for Computer Architecture and Organization, leading weekly discussion sections of about 20 students through how computers work at the hardware level.'],
      },
      {
        when: 'Senior year',
        text: [
          'I became lead TA for Computer Architecture, guiding all 160 students through setting up and troubleshooting their Verilog and x86 environments. I also became a TA for Intro to Computer Science, teaching about 200 students Linux workflows, shell commands, and basic scripting.',
          'Outside the classroom, I was an active member of the National Society of Black Engineers (NSBE), and in my senior year I served on its e-board as Senator, representing my peers at the chapter and national level.',
        ],
      },
      {
        when: 'Next',
        text: ['My experience as a TA is what helped me land an internship at AWS.'],
      },
    ],
  },
  {
    id: 'aws',
    icon: 'aws',
    label: 'AWS',
    title: 'AWS Wickr',
    when: '2023 – 2026',
    moments: [
      {
        when: 'Internship',
        text: [
          "I started with a summer internship on Wickr's Voice and Video team. Wickr was an encrypted messaging startup that AWS had acquired and was integrating with native Amazon infrastructure.",
          "My project centered on operational excellence: porting older dashboards built in Grafana and Prometheus to native AWS CloudWatch, and improving the service's architecture documentation. It ended with a return offer.",
        ],
      },
      {
        when: '2023',
        text: ['I came back full time as a Software Development Engineer. Some of what I worked on:'],
        list: [
          'Led backend design and implementation of multi-region routing for a previously single-region service, defining API contracts and data flows to support region-aware traffic.',
          'Strengthened service reliability by extending canaries and designing escalation workflows, reducing customer notification time to about 45 minutes.',
          'Deployed microservices to AWS isolated partitions (IL6), reducing region expansion time by one week.',
          'Took part in on-call rotations, debugging distributed production systems through logs, metrics, and code-level investigation.',
        ],
      },
      {
        when: 'Promotion',
        text: ['In September 2025, I was promoted to Software Development Engineer II (L5).'],
      },
      {
        when: '2026',
        text: ['My time at AWS ended when I was laid off, which is how I found my way to Boston.'],
      },
    ],
  },
  {
    id: 'asi',
    icon: 'asi',
    label: 'ASI',
    title: 'Air Space Intelligence',
    when: '2026 – Present',
    moments: [
      {
        when: 'Now',
        text: [
          'I moved to Boston to join Air Space Intelligence, where I work on NITMRE GEO, a situational awareness application for Air Force personnel.',
          'Most of my features have been around cueing and notifications: alerting people when a flight may be heading into adverse conditions.',
        ],
      },
    ],
  },
  {
    id: 'aska-awards',
    icon: 'vps',
    label: 'Aska Awards',
    title: 'The Aska Awards',
    when: '2023 – Present',
    moments: [
      {
        when: '2016',
        text: ['My connection to Villa Primary School started in 2016, when I volunteered there as a student.'],
      },
      {
        when: '2023',
        text: ['Once I had a job, I realized how much of a difference I could make by giving back to my community. In 2023 I started the Aska Awards for the top student in each subject at Villa Primary.'],
      },
      {
        when: 'Since then',
        text: ['Other people have followed my lead, and the awards now have multiple individual and corporate sponsors.'],
      },
    ],
  },
]
