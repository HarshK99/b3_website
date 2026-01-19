export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title?: string;
}

export const galleryData: GalleryImage[] = [
  {
    id: '1',
    src: '/images/gallery/classroom-1.jpg',
    alt: 'Modern classroom with students learning',
    title: 'Interactive Learning Environment',
  },
  {
    id: '2',
    src: '/images/gallery/classroom-2.jpg',
    alt: 'Group study session',
    title: 'Collaborative Study Sessions',
  },
  {
    id: '3',
    src: '/images/gallery/classroom-3.jpg',
    alt: 'Digital classroom setup',
    title: 'Technology-Enabled Learning',
  },
  {
    id: '4',
    src: '/images/gallery/classroom-4.jpg',
    alt: 'Library and study area',
    title: 'Well-Equipped Library',
  },
  {
    id: '5',
    src: '/images/gallery/classroom-5.jpg',
    alt: 'Presentation hall',
    title: 'Seminar and Presentation Hall',
  },
  {
    id: '6',
    src: '/images/gallery/classroom-6.jpg',
    alt: 'Student lounge',
    title: 'Comfortable Student Lounge',
  },
];