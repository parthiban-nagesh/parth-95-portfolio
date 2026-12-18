// EDIT YOUR WEBSITE TEXT HERE. See TEXT_EDITING.md for examples.
// Keep quotation marks, commas and property names; change the text inside them.
export type ProjectEntry = { name: string; summary: string; type: string; status: string; url?: string }
export type EducationEntry = { school: string; qualification: string; dates: string; details: string[] }
export type ExperienceMessage = { id: string; folder: 'inbox' | 'archive'; from: string; subject: string; date: string; body: string[] }

export const content = {
  site: { title: 'Parth 95', name: 'Parthiban Nagesh' },
  desktop: {
    computer: { title: 'My Computer', icon: 'computer-0.png' },
    welcome: { title: 'Welcome.txt', icon: 'notepad_1-0.png' },
    computerIntro: "Explore Parthiban's desktop", sectionCountLabel: 'sections',
    start: 'Start', programs: 'Programs', startDescription: 'Personal website',
  },
  // Labels, window titles, icons and status bars for each section.
  sections: {
    about: { title: 'About Me', appTitle: 'About Me - Address Book', icon: 'address_book_card.png', description: 'Meet Me :)' },
    projects: { title: 'Projects', appTitle: 'Projects - Explorer', icon: 'executable_gear-0.png', description: 'Engineering and coding projects.' },
    education: { title: 'Education', appTitle: 'Education.doc - Word', icon: 'wordpad_128-0.png', description: 'Education and coursework.' },
    experience: { title: 'Experience', appTitle: 'Experience - Microsoft Mail', icon: 'mailbox_world-0.png', description: 'Professional experience.' },
    resume: { title: 'Resume', appTitle: 'Resume.doc - Word', icon: 'wordpad_128-0.png', description: 'Resume' },
    personal: { title: 'Personal', appTitle: 'Personal - Media Collection', icon: 'mplayer_10-0.png', description: 'Music, favorites, and life outside work.' },
  },
  about: {
    toolbar: 'Personal address card', kicker: 'ABOUT ME', greeting: 'Senior Electrical Engineering Student at Texas A&M University',
    heading: 'Introduction', paragraphs: ['I am a college student with an interest in cybersecurity, networking, and hardware development', 'Feel free to reach out to me via email', ' - parthibannagesh@gmail.com'],
  },
  projects: {
    path: 'C:\\Portfolio\\Projects', columns: ['Name', 'Type', 'Status'],
    heading: 'Projects', paragraphs: ['Project write-ups are coming soon.', 'Engineering, code, and things built along the way.'],
    entries: [{
      name: "Project title",
      summary: "What you built and what you learned.",
      type: "Web app",
      status: "In progress",
      url: "https://github.com/YOUR_USERNAME/YOUR_REPOSITORY",
    }],
  },
  education: {
    documentName: 'Education.doc', heading: 'Education', paragraphs: ['Education and coursework details are coming soon.'],
    entries: [{
      school: "School name",
      qualification: "Degree or program",
      dates: "Your dates",
      details: ["Relevant coursework or an accurate detail."],
    }],
  },
  experience: {
    folders: { inbox: 'Inbox', archive: 'Archive' }, columns: ['From', 'Subject', 'Date'],
    emptyFolder: 'This folder is empty.', noSelection: 'Choose an entry to read.',
    // Replace this placeholder with your real roles. Each message is one entry.
    messages: [{
      id: 'coming-soon', folder: 'inbox', from: 'Parth 95', subject: 'Experience coming soon', date: '',
      body: ['Professional experience entries will be added here.', 'Each message will describe a role, the work involved, and what I learned.'],
    }] as ExperienceMessage[],
  },
  resume: {
    documentName: 'Resume.doc',
    pdfPath: 'resume/Parthiban_Nagesh_Resume.pdf',
    heading: 'Parthiban Nagesh',
    paragraphs: ['College Station, TX | 713-423-9722 | parthibannagesh@gmail.com | linkedin.com/in/parthiban-nagesh | parthibannagesh.com'],
    blocks: [
      {
        heading: 'EDUCATION',
        title: 'Texas A&M University, College Station, TX August 2023 – May 2027',
        subtitle: 'Bachelor of Science, Electrical Engineering',
        items: [
          'Relevant Coursework: Fundamentals of Networking, Computer Architecture, Digital Logic Design, Electronics',
        ],
      },
      {
        heading: 'EXPERIENCE',
        title: 'CAMS, Houston, TX May 2026 – August 2026',
        subtitle: 'Network Engineer Intern – Security Operations Center',
        items: [
          'Investigated network and system availability issues through infrastructure monitoring, connectivity testing, and diagnostic analysis to identify potential operational and security concerns.',
          'Deployed a self-hosted Zabbix monitoring platform using Docker and Linux to centralize infrastructure health, availability, and performance monitoring while reducing reliance on licensed monitoring software.',
        ],
      },
      {
        title: 'CAMS, Houston, TX June 2025 – August 2025',
        subtitle: 'Cybersecurity Intern – Security Operations Center',
        items: [
          'Monitored and troubleshot network-connected hardware and computing systems using Linux diagnostic tools & Wireshark, identifying connectivity and operational issues for further investigation.',
          'Gained hands-on exposure to enterprise security operations and network infrastructure, assisting with system monitoring, hardware diagnostics, and troubleshooting procedures in a production environment.',
        ],
      },
      {
        heading: 'PROJECTS',
        title: 'Accent Coach Senior Capstone – In Progress',
        subtitle: 'Application Development & Cloud Infrastructure',
        items: [
          'Deployed a Python-based web application on a Microsoft Azure Linux virtual machine, configuring server dependencies, SSH access, and network security rules to support remote application hosting.',
          'Configured HTTPS using Caddy as a reverse proxy, restricted SSH access through Azure firewall rules, and managed Linux system services to support secure application access and reliable server operation.',
        ],
      },
      {
        title: 'Azure Identity and Access Management Lab June 2025',
        subtitle: 'Personal Project',
        items: [
          'Deployed Azure infrastructure and configured Microsoft Entra ID to manage user identities and access in a cloud lab environment.',
          'Configured Cisco Duo multifactor authentication for Windows RDP access and troubleshot authentication failures involving user identity and application permissions.',
        ],
      },
      {
        title: 'Fat Cat TAMUhack 2025 – Best Beginner Hardware Project',
        subtitle: 'Embedded Systems & Hardware Engineer',
        items: [
          'Delivered a working ESP32 system for automated play and treat dispensing by integrating ultrasonic sensors and actuators, then validating firmware and component interactions.',
          'Earned Best Beginner Hardware Project by implementing C/C++ control logic with configurable thresholds and iterating on sensor, firmware, and actuator testing to deliver a working team demonstration.',
        ],
      },
      {
        heading: 'TECHNICAL SKILLS',
        items: [
          'Operating Systems: Linux, Linux Virtual Machines, System Diagnostics, Troubleshooting',
          'Network & Security: Network Diagnostics, Connectivity Testing, Network Infrastructure, Security Operations, System Monitoring',
          'Monitoring & Infrastructure: Zabbix, Docker, Infrastructure Availability Monitoring, Performance Monitoring',
          'Programming: C, C++, Python, Bash, Java',
          'Development Tools: Git/GitHub, VS Code',
        ],
      },
      {
        heading: 'LEADERSHIP & COMMUNITY INVOLVEMENT',
        title: 'Institute of Electrical and Electronics Engineers (IEEE) August 2024 – May 2026',
        subtitle: 'Activities Officer – Texas A&M University Chapter',
        items: [
          'Organized technical workshops and engineering events for 100+ members, coordinating event logistics, student teams, and industry sponsor participation.',
        ],
      },
      {
        title: 'The Big Event, Texas A&M University October 2026 – Present',
        subtitle: 'Staff Assistant',
        items: [
          'Coordinate volunteer logistics and community service project planning, collaborating with student staff to organize large-scale service activities.',
        ],
      },
    ],
  },
  personal: {
    kicker: 'Hobbies and Interests', heading: 'Beyond the resume',
    categories: [{ title: 'Music', text: 'I love music with all my core. Especially live music. Anything from sitting at a bar listening to Jazz or headbangin at a Metal concert. I will add more specific artists and albums to this section, but right now my favorite song is Return Trip by Electric Wizard. I also love to play guitar, and hope to create some original pieces soon...' }, 
      { title: 'Reading', text: 'I love to read when I can. My goal is 20 books a year, so in 50 years I can say I read a 1000 books, but it really ends up being closer to 10-15. But I love all different types of fiction, with my current reads being Mother Nights by Kurt Vonnegut, and Foundation by Isaac Asimov. Would love any recs though. I also hosted a book club for a year and a half, and if youd like to check out some of the books we read, head over here -> https://docs.google.com/document/d/1-yqFxgbYr-vaQ9wHi7q9Bpek76bltpc2CkiAL-tBBf4/edit?tab=t.0' }],
  },
  welcome: {
    windowTitle: 'Welcome.txt - Notepad', helpText: 'About Parthiban Nagesh',
    text: 

`Welcome to my desktop!

Feel free to click around and explore the different apps.

This website will continue to be updated with more content, so check back soon for new sections and projects.

Thanks for visiting!

PS. You can edit this text 

PSS. You can reset the text with File -> Restore welcome text`,
  },
}
