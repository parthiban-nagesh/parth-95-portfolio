// EDIT YOUR WEBSITE TEXT HERE. See TEXT_EDITING.md for examples.
// Keep quotation marks, commas and property names; change the text inside them.
export type ProjectEntry = { name: string; summary: string; type: string; status: string; url?: string }
export type PersonalCategory = { title: string; text: string; link?: { title: string; url: string } }
export type ExperienceMessage = { id: string; folder: string; from: string; subject: string; date: string; body: string[] }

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
    lab: { title: 'Network Lab', appTitle: 'Network Lab - IPv4 Simulator', icon: 'network_three_pcs-0.png', description: 'Browser-based IPv4 network simulator.' },
    network: { title: 'Network Monitor', appTitle: 'Network Monitor - Diagnostics', icon: 'mailnews_12-0.png', description: 'Live HTTPS, DNS and TLS probes.' },
    doom: { title: 'DOOM', appTitle: 'DOOM', icon: 'doom-game.svg', description: 'DOOM · WebAssembly port by diekmann' },
    about: { title: 'About Me', appTitle: 'About Me - Address Book', icon: 'address_book_card.png', description: 'Meet Me :)' },
    projects: { title: 'Projects', appTitle: 'Projects - Explorer', icon: 'executable_gear-0.png', description: 'Engineering and coding projects.' },
    experience: { title: 'Experience', appTitle: 'Experience - Microsoft Mail', icon: 'mailbox_world-0.png', description: 'Professional experience.' },
    resume: { title: 'Resume', appTitle: 'Resume.doc - Word', icon: 'wordpad_128-0.png', description: 'Resume' },
    personal: { title: 'Personal', appTitle: 'Personal - Media Collection', icon: 'mplayer_10-0.png', description: 'Music, favorites, and life outside work.' },
  },
  about: {
    linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/parthiban-nagesh/' },
    portrait: { src: 'images/parth-portrait.jpg', alt: 'Portrait of Parthiban Nagesh' },
    toolbar: 'Personal address card', kicker: 'ABOUT ME', greeting: 'Senior Electrical Engineering Student at Texas A&M University',
    heading: 'Introduction', paragraphs: ['I am a college student with an interest in cybersecurity, networking, and hardware development', 'Feel free to reach out to me via email', ' - parthibannagesh@gmail.com'],
  },
  projects: {
    path: 'C:\\Portfolio\\Projects', columns: ['Name', 'Type', 'Status'],
    heading: 'Projects', paragraphs: ['Project write-ups are coming soon.', 'Engineering, code, and things built along the way.'],
    entries: [{
      name: "Accent Coach",
      summary: "A web application that helps users improve their English pronunciation by providing real-time feedback and personalized exercises. I worked directly on the application development and cloud infrastructure deployment. The application is built using Python and deployed on a Microsoft Azure Linux virtual machine, with HTTPS configured using Caddy as a reverse proxy.", 
      type: "Web Application",
      status: "In progress",
      url: "https://github.com/sarrvesh-1710/accent_coach",
    },
    {
      name: "Azure Identity and Access Management Lab",
      summary: "Part personal project, part documentation of my learning. I deployed Azure infrastructure and configured Microsoft Entra ID to manage user identities and access in a cloud lab environment. I also configured Cisco Duo multifactor authentication for Windows RDP access and troubleshot authentication failures involving user identity and application permissions. This project helped me gain hands-on experience with cloud identity and access management, as well as security best practices for remote access.", 
      type: "Cloud Security Lab",
      status: "June 2025",
      url: "",
    },
    {
      name: "Fat Cat",
      summary: "Hardware project that won Best Beginner Hardware Project at TAMUhack 2025. I worked on the embedded systems and hardware engineering aspects of the project, which involved designing and implementing a system that could automatically dispense treats to a cat based on its behavior. The system used ultrasonic sensors to detect the cat's presence and actuators to dispense the treats, with control logic implemented in C/C++. You should click the link to see the demo. It's worth it, I promise.", 
      type: "Hardware Project",
      status: "TAMUhack 2025",
      url: "https://devpost.com/software/fat-cat-4w3uei?_gl=1*3idoat*_gcl_au*MTk0NzIxNDM0NS4xNzk3NTc3NjI3*_ga*MTcwMjk5NDE1MC4xNzk3NTc3NjI4*_ga_0YHJK3Y10M*czE3OTc1Nzc2MjgkbzEkZzEkdDE3OTc1Nzc2MzAkajU4JGwwJGgw",
    },
    {
      name: "Cycle Guard",
      summary: "Designed and implemented a smart bicycle security system that uses sensors and a microcontroller to detect unauthorized movement and alert the owner via a mobile app. The system utilized GPS tracking to detect movement and transmit location-based alerts to a web application.", 
      type: "Hardware Project",
      status: "IEEE Technathon 2025",
      url: "https://devpost.com/software/anti-theft-bike-lock?_gl=1*jwp0am*_gcl_au*MTk0NzIxNDM0NS4xNzk3NTc3NjI3*_ga*MTcwMjk5NDE1MC4xNzk3NTc3NjI4*_ga_0YHJK3Y10M*czE3OTc1ODEzMjIkbzIkZzAkdDE3OTc1ODEzMjIkajYwJGwwJGgw",
    }
  ] as ProjectEntry[],
  },
  experience: {
    folders: { inbox: 'Inbox', archive: 'Archive' , organization: 'Social'}, columns: ['From', 'Subject', 'Date'],
    emptyFolder: 'This folder is empty.', noSelection: 'Choose an entry to read.',
    // Replace this placeholder with your real roles. Each message is one entry.
    messages: [
    {
      id: 'explanation', folder: 'inbox', from: 'Parth 95', subject: 'Welcome to the mailbox', date: '12/16/2026',
      body: ['Check out other inboxes to see my previous professional and extracurricular experience :D', 'Each message will describe a role, the work involved, and what I learned.'],
    }, 
    
    {
      id: 'cams-cybersecurity-2025', folder: 'archive', from: 'CAMS Bluewire', subject: 'Cybersecurity Intern', date: 'June 2025 – August 2025',
      body: ['Got the experience to work in a SOC environment. From monitoring and working on simple tickets, to shadowing and learning from anyone I could, I learned a lot from my time at CAMS Bluewire',],
    },
    {
      id: 'cams-network-engineer-2026', folder: 'archive', from: 'CAMS Bluewire', subject: 'Network Engineer Intern', date: 'May 2026 – August 2026',
      body: ['I enjoyed it so much in 2025, I had to come back a second time. This time around though, I got the chance to get more hands-on experience with networking and infrastructure monitoring.', 
            'I got to develop tools that had a direct impact on the SOC team and their ability to monitor their clients. I developed and deployed a self-hosted Zabbix monitoring platform using Docker and Linux to centralize infrastructure health, availability, and performance monitoring while reducing reliance on licensed monitoring software. Most importantly, I documented it all to be able to pass on to the team there.'],
    },
    {
      id: 'eye-level', folder: 'archive', from: 'Eye Level', subject: 'Tutor', date: 'Various summers 2021 – 2023',
      body: ['Was a tutor for students in elementary and middle school, helping them with math, reading, and writing. Helped with teaching new concepts and also grading papers. ', 
            'If I can explain it to a 10 year old, I can explain it to anyone.'],

    },
    {
      id: 'ieee-officer', folder: 'organization', from: 'Institute of Electrical and Electronics Engineers', subject: 'Activities Officer', date: 'August 2024 – May 2026',
      body: ['Was the Activities Officer for the Texas A&M University IEEE chapter for 2 years, and was responsible for organizing socials, collaborating with other student organizations, and assisting with technical workshops and events.'],

    },
    {
      id: 'the-big-event', folder: 'organization', from: 'The Big Event', subject: 'Staff Assistant', date: 'October 2026 – Present',
      body: ['Part of the student staff team that organizes and coordinates volunteer logistics between student volunteers and the local community. The Big Event is a yearly event that brings students together to volunteer in our local area. This can involve housework, cleaning, and other community service activities.'],

    },
    {
      id: 'kanm', folder: 'organization', from: 'KANM Student Radio', subject: 'Student DJ', date: 'August 2025 - December 2025',
      body: ['Had the opportunity to host my own Radio show on KANM, the student-run radio station at Texas A&M University. Check out the songs I played from my last ever show: https://spinitron.com/KANM/pl/21488658/The-House-House. Best part was being able to make people listen to my music lol.'],

    },
  ] as ExperienceMessage[],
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
    kicker: 'Hobbies and Interests', heading: 'Beyond the Resume',
    categories: [
      { title: 'Music', text: 'I love music with all my core. Especially live music. Anything from sitting at a bar listening to jazz or headbangin at a metal concert. Right now my favorite song is Return Trip by Electric Wizard. I also love to play guitar, and hope to create some original pieces soon...' }, 
      { title: 'Reading', text: 'I love to read when I can. My goal is 20 books a year, so in 50 years I can say I read a 1,000 books, but it really ends up being closer to 10-15. But I love all different types of fiction, with my current reads being Mother Night by Kurt Vonnegut, and Foundation by Isaac Asimov. Would love any recs though. I also hosted a book club for a year and a half, and if you want to check out some of the books we read, head over here -> ', link: { title: 'Book club reading list', url: 'https://docs.google.com/document/d/1-yqFxgbYr-vaQ9wHi7q9Bpek76bltpc2CkiAL-tBBf4/edit?tab=t.0' } } ] as PersonalCategory[],
  },
  doom: {
    restartLabel: 'Restart game', openLabel: 'Open in new tab',
    loadingText: 'Loading DOOM…', errorText: 'DOOM could not load. Try Restart game or Open in new tab.',
    canvasLabel: 'DOOM game. Enter starts, arrows move, Ctrl fires, Space opens doors, Escape opens the game menu.',
    engineUrl: 'https://diekmann.github.io/wasm-fizzbuzz/doom/doom.wasm',
    buttons: [
      { label: 'Enter', key: 13 }, { label: '←', key: 172 }, { label: '↑', key: 173 },
      { label: '↓', key: 175 }, { label: '→', key: 174 }, { label: 'Fire', key: 157 },
      { label: 'Open', key: 32 }, { label: 'Esc', key: 27 },
    ],
    credit: 'Port by diekmann',
    playUrl: 'https://diekmann.github.io/wasm-fizzbuzz/doom/',
    sourceUrl: 'https://github.com/diekmann/wasm-fizzbuzz/tree/main/doom',
    controls: 'Click the game to focus. Enter starts, arrow keys move, Ctrl fires, Space opens doors, and Escape opens the game menu. Click the window title bar to return to the desktop controls.',
  },
  welcome: {
    windowTitle: 'Welcome.txt - Notepad', helpText: 'About Parthiban Nagesh',
    text: 

`Welcome to my desktop!

Feel free to click around and explore the different apps.

This website will continue to be updated with more content, so check back soon for new sections and projects.

Thanks for visiting!

PS. You can edit this text 

PPS. You can reset the text with File -> Restore welcome text`,
  },
}
