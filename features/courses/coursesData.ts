export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  price: string;
  features: string[];
}

export const coursesData: Course[] = [
  {
    id: 'ca-foundation',
    title: 'CA Foundation',
    description: 'Comprehensive preparation for CA Foundation exams with expert faculty.',
    duration: '6 months',
    level: 'Beginner',
    price: '₹25,000',
    features: ['Live Classes', 'Study Materials', 'Mock Tests', 'Doubt Clearing'],
  },
  {
    id: 'ca-intermediate',
    title: 'CA Intermediate',
    description: 'Advanced coaching for CA Intermediate with practical focus.',
    duration: '8 months',
    level: 'Intermediate',
    price: '₹35,000',
    features: ['Expert Faculty', 'Case Studies', 'Revision Sessions', 'Exam Tips'],
  },
  {
    id: 'class-11-12',
    title: 'Class 11-12 Commerce',
    description: 'Holistic preparation for board exams and competitive entrances.',
    duration: '2 years',
    level: 'High School',
    price: '₹15,000/year',
    features: ['Subject Experts', 'Regular Tests', 'Career Guidance', 'Parent Meetings'],
  },
];