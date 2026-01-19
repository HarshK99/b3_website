export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    role: 'CA Final Qualified',
    content: 'The coaching provided here transformed my understanding of accounting. The faculty\'s guidance was instrumental in my success.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Priya Patel',
    role: 'Class 12 Student',
    content: 'Excellent teaching methods and regular assessments helped me score 95% in my board exams. Highly recommended!',
    rating: 5,
  },
  {
    id: '3',
    name: 'Amit Kumar',
    role: 'CA Intermediate Student',
    content: 'The practical approach to learning and doubt-clearing sessions made complex topics easy to grasp.',
    rating: 5,
  },
];