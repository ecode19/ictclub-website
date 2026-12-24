import { BookOpen, ChartColumn, Code2, FlaskConical, Laptop, Microscope, Palette, ShieldCheck } from 'lucide-react'

// Text and choices for the register page (src/pages/RegisterPage.jsx)

export const campus = {
  photo: '/img/campus-building.webp',
  photoAlt: 'A teaching building at Mwenge Catholic University, surrounded by trees and lawn',
  place: 'Mwenge Catholic University · Moshi, Tanzania',
  title: 'Start your journey in tech.',
  text: 'Join students who learn, build and share real projects together, right here on campus.',
}

// The same courses as the old Laravel register form. `value` is what Laravel saves as the user's course.
export const courses = [
  { value: 'BScCS', icon: Laptop },
  { value: 'BAGEN', icon: BookOpen },
  { value: 'Biology ICT', icon: Microscope },
  { value: 'Chemistry ICT', icon: FlaskConical },
  { value: 'Statistics ICT', icon: ChartColumn },
]

// Departments a new member can join. `value` is what Laravel saves as the user's category.
export const departments = [
  { value: 'programming', label: 'Programming', icon: Code2 },
  { value: 'graphics designing', label: 'Graphics Designing', icon: Palette },
  { value: 'cyber security', label: 'Cyber Security', icon: ShieldCheck },
]

// Password rules: the same ones Laravel checks when the form is sent
export const passwordRules = [
  { label: 'At least 8 characters', test: (password) => password.length >= 8 },
  { label: 'Upper and lower case letters', test: (password) => /[a-z]/.test(password) && /[A-Z]/.test(password) },
  { label: 'A number', test: (password) => /[0-9]/.test(password) },
  { label: 'A symbol, like ! or #', test: (password) => /[^a-zA-Z0-9]/.test(password) },
]
