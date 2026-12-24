// All the text on the homepage lives here.
// To change what the page says, edit this file: the components only display it.

import {
  GraduationCap,
  Handshake,
  Award,
  Laptop,
  Users,
  Rocket,
  CalendarDays,
  UserPlus,
  LayoutGrid,
  Presentation,
} from 'lucide-react'

export const motto = 'Inspire, Innovate, Integrate'

export const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Departments', href: '/#departments' },
  { label: 'Projects', href: '/#projects' },
  { label: 'News', href: '/#news' },
  { label: 'Team', href: '/#team' },
]

export const stats = [
  { value: '4', label: 'Departments' },
  { value: '3', label: 'Membership types' },
  { value: '2023', label: 'Founded' },
  { value: '4', label: 'Partners' },
]

export const about = {
  title: 'Welcome to the Mwenge Catholic University ICT Club!',
  text:
    'We are a community of technology enthusiasts dedicated to learning, innovating and collaborating in the field of ICT. Our goal is to give students opportunities to explore and develop their skills in programming, graphic design, web development, networking, computer maintenance and cybersecurity. Join us today and discover your passion for technology!',
}

export const benefits = [
  {
    icon: Laptop,
    title: 'Hands-on learning',
    text: 'Practical sessions where you build, break and fix real things, not just read about them.',
  },
  {
    icon: Users,
    title: 'Peer mentorship',
    text: 'Learn alongside students who share your interests, and from seniors who have been there.',
  },
  {
    icon: Rocket,
    title: 'Real projects',
    text: 'Work in teams on websites, robots and systems that solve problems around campus.',
  },
  {
    icon: CalendarDays,
    title: 'Events & networking',
    text: 'Workshops, talks and meetups that connect you with partners and the wider tech community.',
  },
]

export const membershipTypes = [
  {
    icon: GraduationCap,
    name: 'Honorary membership',
    text: 'For students pursuing Computer Science or ICT as their programme.',
  },
  {
    icon: Handshake,
    name: 'Associate members',
    text: 'For individuals or institutions who want to support and work with the club.',
  },
  {
    icon: Award,
    name: 'Expert members',
    text: 'For graduates of Computer Science at Mwenge Catholic University.',
  },
] 

export const joinSteps = [
  {
    icon: UserPlus,
    title: 'Register online',
    text: 'Create your account with your university registration number.',
  },
  {
    icon: LayoutGrid,
    title: 'Pick a department',
    text: 'Choose the area you want to grow in: you can explore others later.',
  },
  {
    icon: Presentation,
    title: 'Join the sessions',
    text: 'Attend classes, events and project meetings with your new team.',
  },
]

export const videoUrl = 'https://www.youtube.com/embed/Dm-5LJc03rM'

export const partners = [
  { name: 'Mwenge Catholic University', logo: '/img/mwecau.png' },
  { name: 'Misitu', logo: '/img/misitu2.png' },
  { name: 'University partner', logo: '/img/univer.jpg' },
  { name: 'Ternet', logo: '/img/ternet.png' },
]

export const contact = {
  address: 'P.O. Box 1226, Moshi, Kilimanjaro',
  phone: '+255-27-2974 110',
  website: 'https://mwecauictclub.ac.tz',
}

// The big "call to action" banner near the bottom of the homepage
export const callToAction = {
  label: 'Your journey starts here',
  title: 'Ready to build the future with us?',
  text: 'Join a community of students who learn by doing. Pick a department, work on real projects and grow your skills, whatever your level.',
  points: ['Open to all MWECAU students', 'No experience needed', 'Learn from your peers'],
}
