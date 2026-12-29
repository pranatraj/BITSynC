export interface Opportunity {
  id: string;
  title: string;
  category: 'events' | 'hackathons' | 'workshops' | 'internships' | 'placements' | 'announcements';
  campus: 'Main Campus' | 'Lalpur Unit' | 'Both';
  date: string;
  deadline?: string;
  location: string;
  organizer: string;
  description: string;
  eligibility: string;
  link: string;
  featured?: boolean;
  tags: string[];
}

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: '1',
    title: 'BIT Mesra Annual Tech Fest - Pantheon 2025',
    category: 'events',
    campus: 'Both',
    date: 'April 12-14, 2025',
    deadline: 'April 5, 2025',
    location: 'Main Auditorium & Online',
    organizer: 'BIT Mesra IEEE & Technical Societies',
    description: 'The biggest techno-management fest of eastern India featuring robotics, coding marathons, AI challenges, and guest lectures from industry leaders. Open to all Lalpur and Main campus students.',
    eligibility: 'All BIT Students',
    link: '#register',
    featured: true,
    tags: ['Tech Fest', 'Robotics', 'Coding', 'Main & Lalpur']
  },
  {
    id: '2',
    title: 'Cross-Campus AI Hackathon: CodeSync 2025',
    category: 'hackathons',
    campus: 'Both',
    date: 'March 28-29, 2025',
    deadline: 'March 24, 2025',
    location: 'BIT Lalpur Computer Centre & Online',
    organizer: 'Google Developer Student Club (GDSC)',
    description: 'A 24-hour hackathon bridging students from Lalpur and Main Campus to build AI solutions for smart campuses. Cash prizes worth ₹50,000.',
    eligibility: 'B.Tech / MCA / BCA Students',
    link: '#register',
    featured: true,
    tags: ['Hackathon', 'AI', 'Team Building']
  },
  {
    id: '3',
    title: 'Advanced Cloud & DevOps Workshop',
    category: 'workshops',
    campus: 'Lalpur Unit',
    date: 'April 2, 2025',
    deadline: 'March 30, 2025',
    location: 'Seminar Hall, BIT Lalpur',
    organizer: 'Training & Placement Cell, Lalpur',
    description: 'Hands-on workshop covering Docker, Kubernetes, and AWS deployment pipelines conducted by senior alumni working at top tech firms.',
    eligibility: 'CSE / IT / MCA (Final & Pre-Final Year)',
    link: '#register',
    featured: false,
    tags: ['AWS', 'Docker', 'DevOps']
  },
  {
    id: '4',
    title: 'Google Summer of Code Mentorship & Guidance Session',
    category: 'workshops',
    campus: 'Both',
    date: 'March 22, 2025',
    deadline: 'March 20, 2025',
    location: 'Virtual (Google Meet)',
    organizer: 'Open Source Coding Club',
    description: 'Learn how to crack GSoC from past BIT Mesra and Lalpur open-source contributors. Proposal writing, finding organizations, and git workflows.',
    eligibility: 'All Years',
    link: '#register',
    featured: true,
    tags: ['GSoC', 'Open Source', 'Mentorship']
  },
  {
    id: '5',
    title: 'Microsoft Software Engineering Summer Intern 2025',
    category: 'internships',
    campus: 'Both',
    date: 'Summer 2025 (8 Weeks)',
    deadline: 'March 25, 2025',
    location: 'Remote / Bangalore / Hyderabad',
    organizer: 'Microsoft University Recruiting',
    description: 'Exclusive internship opportunity for pre-final year B.Tech and MCA students across Main Campus and Lalpur Unit. Excellent PPO conversion rate.',
    eligibility: 'B.Tech CSE/IT/ECE & MCA (CGPA >= 7.5)',
    link: '#apply',
    featured: true,
    tags: ['Internship', 'Microsoft', 'Software Engineering']
  },
  {
    id: '6',
    title: 'Amazon SDE-1 On-Campus Placement Drive',
    category: 'placements',
    campus: 'Both',
    date: 'April 18, 2025',
    deadline: 'April 10, 2025',
    location: 'Main Campus Placement Cell / Hybrid',
    organizer: 'Central T&P Cell BIT Mesra',
    description: 'Annual placement drive for 2025 graduating batch. Online assessment followed by 3 rounds of technical and managerial interviews.',
    eligibility: '2025 Graduating Batch (B.Tech & MCA)',
    link: '#apply',
    featured: true,
    tags: ['Placement', 'Amazon', 'Full-Time']
  },
  {
    id: '7',
    title: 'Mid-Semester Examination Schedule Notice (Spring 2025)',
    category: 'announcements',
    campus: 'Both',
    date: 'Posted Today',
    location: 'Academic Section',
    organizer: 'Controller of Examinations',
    description: 'Mid-semester examinations for B.Tech, B.Pharm, MCA, and MBA programs will commence from April 1st, 2025. Detailed seating arrangement released.',
    eligibility: 'All Enrolled Students',
    link: '#notice',
    featured: false,
    tags: ['Exam Notice', 'Academic']
  },
  {
    id: '8',
    title: 'Fintech Hackathon & Ideathon 2025',
    category: 'hackathons',
    campus: 'Lalpur Unit',
    date: 'April 5, 2025',
    deadline: 'April 1, 2025',
    location: 'BIT Lalpur Auditorium',
    organizer: 'Finance & Tech Club',
    description: 'Build decentralized finance or smart banking apps. Mentorship provided by leading fintech experts from Mumbai and Bangalore.',
    eligibility: 'Open to all BIT students',
    link: '#register',
    featured: false,
    tags: ['Fintech', 'Ideathon', 'Web3']
  }
];

export const CAMPUS_STATS = {
  activeStudents: '4,500+',
  mainCampusStudents: '3,000+',
  lalpurStudents: '1,500+',
  verifiedOpportunities: '120+',
  partnerCompanies: '85+'
};
