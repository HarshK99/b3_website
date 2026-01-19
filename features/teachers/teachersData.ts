export interface Teacher {
  id: string;
  name: string;
  photo: string;
  subjects: string[];
  qualifications: string[];
  experience: string;
}

export const teachersData: Teacher[] = [
  {
    id: '1',
    name: 'Dr. Rajesh Kumar',
    photo: '/images/teachers/rajesh-kumar.jpg',
    subjects: ['Accounting', 'Financial Management', 'Taxation'],
    qualifications: ['PhD in Commerce', 'CA (Chartered Accountant)', 'MBA Finance'],
    experience: '15+ years',
  },
  {
    id: '2',
    name: 'Prof. Meera Sharma',
    photo: '/images/teachers/meera-sharma.jpg',
    subjects: ['Mathematics', 'Statistics', 'Economics'],
    qualifications: ['MSc Mathematics', 'BEd', 'Certified Math Educator'],
    experience: '12+ years',
  },
  {
    id: '3',
    name: 'Mr. Amit Patel',
    photo: '/images/teachers/amit-patel.jpg',
    subjects: ['Business Studies', 'Entrepreneurship', 'Legal Aspects'],
    qualifications: ['LLB', 'MBA', 'Company Secretary'],
    experience: '10+ years',
  },
  {
    id: '4',
    name: 'Ms. Priya Singh',
    photo: '/images/teachers/priya-singh.jpg',
    subjects: ['English', 'Communication Skills', 'General Studies'],
    qualifications: ['MA English Literature', 'BEd', 'TESOL Certified'],
    experience: '8+ years',
  },
];