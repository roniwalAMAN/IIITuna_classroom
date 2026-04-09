export const studentCourses = [
  {
    id: 'MA2101',
    subject: 'Engineering Mathematics III',
    teacher: 'Dr. Ashish Jain',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
    credits: 4,
    section: 'IT-E',
    semester: 'Semester 4',
  },
  {
    id: 'CS3141',
    subject: 'Cloud Computing and Applications',
    teacher: 'Dr. Veena Khandelwal',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    credits: 3,
    section: 'IT-E',
    semester: 'Semester 6',
  },
  {
    id: 'IT2130',
    subject: 'Fundamentals of Data Science',
    teacher: 'Dr. Veena Khandelwal',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    credits: 4,
    section: 'IT-E',
    semester: 'Semester 5',
  },
  {
    id: 'CS3102',
    subject: 'Computer Networks',
    teacher: 'Dr. Rahul Sharma',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800',
    credits: 3,
    section: 'IT-E',
    semester: 'Semester 5',
  },
];

export const getStudentCourseById = (id) => studentCourses.find((course) => course.id === id);
