import { Settings } from '../models/Settings.js';
import { Notice } from '../models/Notice.js';
import { Activity } from '../models/Activity.js';

export async function seedInitialData() {
  const settingsCount = await Settings.countDocuments();
  if (settingsCount === 0) {
    await Settings.create({ key: 'primary' });
  }

  const noticeCount = await Notice.countDocuments();
  if (noticeCount === 0) {
    await Notice.insertMany([
      {
        title: 'Admissions Open: Nursery, L.K.G., U.K.G. & Classes I – XII',
        description:
          'English-medium CBSE-pattern admissions open at Musaila Khurd, Khukhundu campus. Transport facility available across nearby routes.',
        category: 'Admissions',
        isActive: true,
        isPinned: true,
      },
      {
        title: 'Dedicated School Transport Routes Active',
        description:
          'M.S. Academy vans operate daily covering Khukhundu, Musaila Khurd, Bahadurpur, and adjoining Deoria areas.',
        category: 'General',
        isActive: true,
        isPinned: false,
      },
      {
        title: 'Parent-Teacher Academic Review & Campus Visits',
        description:
          'Parents are welcome to visit the Khukhundu campus office between 8:00 AM and 2:30 PM on working days.',
        category: 'Academic',
        isActive: true,
        isPinned: false,
      },
    ]);
  }

  const activityCount = await Activity.countDocuments();
  if (activityCount === 0) {
    await Activity.insertMany([
      {
        title: 'Independence Day Flag & Cultural Assembly',
        category: 'National Pride',
        description:
          'Patriotic marches, speeches, and student performances uniting the entire Musaila Khurd campus.',
        videoUrl: 'https://www.youtube.com/watch?v=QRUZZdCBVgs',
        isFeatured: true,
      },
      {
        title: 'Navratri & Festive Stage Celebrations',
        category: 'Culture & Heritage',
        description:
          'Vibrant traditional attire, group dances, and community celebrations fostering joy and togetherness.',
        videoUrl: 'https://www.youtube.com/watch?v=yaoabR26L44',
        isFeatured: true,
      },
      {
        title: 'Educational Tours & School Picnics',
        category: 'Experiential Learning',
        description:
          'Guided outdoor excursions giving students hands-on curiosity, teamwork, and memorable friendships.',
        videoUrl: 'https://www.youtube.com/watch?v=qRvgJ0HnLyQ',
        isFeatured: true,
      },
      {
        title: 'Inter-School Annual Dance & Stage Showcases',
        category: 'Student Talent',
        description:
          'M.S. Academy students representing our school proudly at regional annual functions across Deoria.',
        videoUrl: 'https://www.youtube.com/watch?v=kEgU6vLCQno',
        isFeatured: true,
      },
    ]);
  }
}
