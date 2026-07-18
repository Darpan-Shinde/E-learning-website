export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  youtubeUrl: string;
  duration: string;
  students: number;
  rating: number;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  youtubeUrl: string;
  completed?: boolean;
}

// Helper function to calculate total course duration from lessons
const calculateCourseDuration = (lessons: Lesson[]): string => {
  let totalSeconds = 0;
  
  lessons.forEach(lesson => {
    const duration = lesson.duration;
    const parts = duration.toLowerCase().replace(/[^0-9.:]/g, '').split(':');
    
    if (parts.length === 1) {
      const num = parseFloat(parts[0]);
      if (duration.includes('hour')) {
        totalSeconds += num * 3600;
      } else if (duration.includes('min')) {
        totalSeconds += num * 60;
      } else {
        totalSeconds += num;
      }
    } else if (parts.length === 2) {
      totalSeconds += parseInt(parts[0]) * 60 + parseInt(parts[1]);
    } else if (parts.length === 3) {
      totalSeconds += parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseInt(parts[2]);
    }
  });
  
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else {
    return `${minutes}m`;
  }
};

export const coursesData: Course[] = [
  {
    id: "react-basics",
    title: "React.js Fundamentals",
    description: "Learn the basics of React.js including components, props, state, and hooks.",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
    youtubeUrl: "https://www.youtube.com/embed/Tn6-PIqc4UM",
    duration: "3h 30m",
    students: 1247,
    rating: 4.6,
    category: "Web Development",
    level: "Beginner",
    lessons: [
      {
        id: "1",
        title: "Introduction to React",
        duration: "15 min",
        youtubeUrl: "https://www.youtube.com/embed/Tn6-PIqc4UM"
      },
      {
        id: "2", 
        title: "Components and JSX",
        duration: "25 min",
        youtubeUrl: "https://www.youtube.com/embed/SqcY0GlETPk"
      }
    ]
  },
   {
    id: "cybersecurity",
    title: "CompTIA Security",
    description: "Master cybersecurity fundamentals and prepare for CompTIA Security+ certification.",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop",
    youtubeUrl: "https://youtu.be/eILUmCJhl64?si=gTvfNO11E8BNMPTn",
    duration: "8m 27s",
    students: 892,
    rating: 4.3,
    category: "Cybersecurity",
    level: "Beginner",
    lessons: [
      {
        id: "1",
        title: "Course Introduction",
        duration: "15 min",
        youtubeUrl: "/videos/0_Course_Introduction.mp4"
      }
    ]
    },

  {
    id: "python-data-science",
    title: "Python for Data Science",
    description: "Master Python programming for data analysis, visualization, and machine learning.",
    thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop",
    youtubeUrl: "https://www.youtube.com/embed/rfscVS0vtbw",
    duration: "15h 20m",
    students: 743,
    rating: 4.4,
    category: "Data Science",
    level: "Intermediate",
    lessons: [
      {
        id: "1",
        title: "Python Basics for Data Science",
        duration: "30 min",
        youtubeUrl: "https://www.youtube.com/embed/rfscVS0vtbw"
      }
    ]
  },
  {
    id: "javascript-advanced",
    title: "Advanced JavaScript Concepts",
    description: "Deep dive into advanced JavaScript topics including closures, promises, and async/await.",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop",
    youtubeUrl: "https://www.youtube.com/embed/hKB-YGF14SY",
    duration: "6h 15m",
    students: 1089,
    rating: 4.5,
    category: "Programming",
    level: "Advanced",
    lessons: [
      {
        id: "1",
        title: "Understanding Closures",
        duration: "20 min",
        youtubeUrl: "https://www.youtube.com/embed/hKB-YGF14SY"
      },
      {
        id: "2",
        title: "JavaScript Variables",
        duration: "20 min",
        youtubeUrl: "https://youtu.be/mL1IcxIUd5Y?si=GOENnE0rN2eGyrW6"
      }
    ]
  },
  {
    id: "html-css",
    title: "Complete HTML and CSS Course",
    description: "Learn HTML and CSS from scratch with comprehensive video tutorials in Hindi.",
    thumbnail: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=400&h=250&fit=crop",
    youtubeUrl: "/videos/Complete%20HTML%20and%20CSS%20Course%20in%20Hindi%20(Indroduction).mp4",
    duration: "47m 17s",
    students: 2156,
    rating: 4.7,
    category: "Web Development",
    level: "Beginner",
    lessons: [
      { id: "1", title: "Course Introduction", duration: "36 sec", youtubeUrl: "/videos/Complete%20HTML%20and%20CSS%20Course%20in%20Hindi%20(Indroduction).mp4" },
      { id: "2", title: "How to Follow this Course", duration: "36 sec", youtubeUrl: "/videos/How%20to%20Follow%20this%20course%20(Complete%20HTML%20and%20CSS%20Course).mp4" },
      { id: "3", title: "What is HTML and CSS - Part 1", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%201.mp4" },
      { id: "4", title: "What is HTML and CSS - Part 2", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%202.mp4" },
      { id: "5", title: "What is HTML and CSS - Part 3", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%203.mp4" },
      { id: "6", title: "What is HTML and CSS - Part 4", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%204.mp4" },
      { id: "7", title: "What is HTML and CSS - Part 5", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%205.mp4" },
      { id: "8", title: "What is HTML and CSS - Part 6", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%206.mp4" },
      { id: "9", title: "What is HTML and CSS - Part 7", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%207.mp4" },
      { id: "10", title: "What is HTML and CSS - Part 8", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%208.mp4" },
      { id: "11", title: "What is HTML and CSS - Part 9", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%209.mp4" },
      { id: "12", title: "What is HTML and CSS - Part 10", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%2010.mp4" },
      { id: "13", title: "What is HTML and CSS - Part 11", duration: "36 sec", youtubeUrl: "/videos/What%20is%20HTML%20and%20CSS%2011.mp4" }
    ]
  },
  {
    id: "java-fundamentals",
    title: "Java Programming Fundamentals",
    description: "Learn Java programming from basics including JDK setup, variables, data types, and core concepts.",
    thumbnail: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=250&fit=crop",
    youtubeUrl: "/videos/1_Java_Introduction.mp4",
    duration: "1h 17m",
    students: 1850,
    rating: 4.8,
    category: "Programming",
    level: "Beginner",
    lessons: [
      { id: "1", title: "Java Introduction", duration: "15 min", youtubeUrl: "/videos/1_Java_Introduction.mp4" },
      { id: "2", title: "Java Development Kit (JDK) Setup", duration: "12 min", youtubeUrl: "/videos/2_Java_Development_Kit_Setup.mp4" },
      { id: "3", title: "First Code in Java", duration: "18 min", youtubeUrl: "/videos/3_First_Code_in_Java.mp4" },
      { id: "4", title: "How Java Works", duration: "20 min", youtubeUrl: "/videos/4_How_Java_Works.mp4" },
      { id: "5", title: "Variables in Java", duration: "16 min", youtubeUrl: "/videos/5_Variables_in_Java.mp4" },
      { id: "6", title: "Data types in Java", duration: "22 min", youtubeUrl: "/videos/6_Data_types_in_Java.mp4" },
      { id: "7", title: "Literal in Java", duration: "14 min", youtubeUrl: "/videos/7_Literal_in_Java.mp4" },
      { id: "8", title: "Type Conversion in Java", duration: "18 min", youtubeUrl: "/videos/8_Type_Conversion_in_Java.mp4" }
    ]
  },
  {
    id: "ai-chatbot",
    title: "AI ChatBot Development",
    description: "Learn to create intelligent chatbots using Python and GPT technology in just minutes.",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop",
    youtubeUrl: "/videos/Create%20a%20Python%20GPT%20Chatbot%20-%20In%20Under%204%20Minutes.mp4",
    duration: "3m 55s",
    students: 1230,
    rating: 4.9,
    category: "Artificial Intelligence",
    level: "Intermediate",
    lessons: [
      { id: "1", title: "Create a Python GPT Chatbot - In Under 4 Minutes", duration: "4 min", youtubeUrl: "/videos/Create%20a%20Python%20GPT%20Chatbot%20-%20In%20Under%204%20Minutes.mp4" }
    ]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Fundamentals",
    description: "Learn the principles of user interface and user experience design.",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
    youtubeUrl: "https://www.youtube.com/embed/c9Wg6Cb_YlU",
    duration: "4h 30m",
    students: 567,
    rating: 4.2,
    category: "Design",
    level: "Beginner",
    lessons: [
      {
        id: "1",
        title: "Design Thinking Process",
        duration: "18 min",
        youtubeUrl: "https://www.youtube.com/embed/c9Wg6Cb_YlU"
      }
    ]
  }
];

export const userProgress = {
  "react-basics": 65,
  "python-data-science": 30,
  "javascript-advanced": 15,
  "cybersecurity": 0,
  "html-css": 0,
  "java-fundamentals": 0,
  "ai-chatbot": 0
};