import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Simple OpenAI API call without importing the library
const OPENAI_API_KEY = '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';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/Html And Css', express.static(path.join(__dirname, '../../Html And Css')));
app.use('/Comptia Security', express.static(path.join(__dirname, '../../Comptia Security')));
app.use('/Java', express.static(path.join(__dirname, '../../Java')));
app.use('/AI ChatBot', express.static(path.join(__dirname, '../../AI ChatBot')));

// Data files
const dataDir = './server/data';
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const readData = (filename) => {
  const filepath = path.join(dataDir, filename);
  if (!fs.existsSync(filepath)) return [];
  return JSON.parse(fs.readFileSync(filepath, 'utf8'));
};

const writeData = (filename, data) => {
  fs.writeFileSync(path.join(dataDir, filename), JSON.stringify(data, null, 2));
};

// Initialize data
const initData = () => {
  if (!fs.existsSync(path.join(dataDir, 'courses.json'))) {
    const courses = [
      {
        id: "react-basics",
        title: "React.js Fundamentals",
        description: "Learn the basics of React.js including components, props, state, and hooks.",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
        youtubeUrl: "https://www.youtube.com/embed/Tn6-PIqc4UM",
        duration: "3h 30m",
        students: 15420,
        rating: 4.8,
        category: "Web Development",
        level: "Beginner",
        lessons: [
          { id: "1", title: "Introduction to React", duration: "15 min", youtubeUrl: "https://www.youtube.com/embed/Tn6-PIqc4UM" },
          { id: "2", title: "Components and JSX", duration: "25 min", youtubeUrl: "https://www.youtube.com/embed/SqcY0GlETPk" }
        ]
      },
      {
        id: "cybersecurity",
        title: "CompTIA Security",
        description: "Master cybersecurity fundamentals and prepare for CompTIA Security+ certification.",
        thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop",
        youtubeUrl: "https://youtu.be/eILUmCJhl64?si=gTvfNO11E8BNMPTn",
        duration: "8m 27s",
        students: 8547,
        rating: 4.7,
        category: "Cybersecurity",
        level: "Beginner",
        lessons: [{ id: "1", title: "Course Introduction", duration: "15 min", youtubeUrl: "/videos/0_Course_Introduction.mp4" }]
      },
      {
        id: "html-css",
        title: "Complete HTML and CSS Course",
        description: "Learn HTML and CSS from scratch with comprehensive video tutorials in Hindi.",
        thumbnail: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=400&h=250&fit=crop",
        youtubeUrl: "/Html And Css/Complete HTML and CSS Course in Hindi (Indroduction).mp4",
        duration: "47m 17s",
        students: 25000,
        rating: 4.9,
        category: "Web Development",
        level: "Beginner",
        lessons: [
          { id: "1", title: "Course Introduction", duration: "10 min", youtubeUrl: "/Html And Css/Complete HTML and CSS Course in Hindi (Indroduction).mp4" },
          { id: "2", title: "How to Follow this Course", duration: "8 min", youtubeUrl: "/Html And Css/How to Follow this course (Complete HTML and CSS Course).mp4" },
          { id: "3", title: "What is HTML and CSS - Part 1", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 1.mp4" },
          { id: "4", title: "What is HTML and CSS - Part 2", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 2.mp4" },
          { id: "5", title: "What is HTML and CSS - Part 3", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 3.mp4" },
          { id: "6", title: "What is HTML and CSS - Part 4", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 4.mp4" },
          { id: "7", title: "What is HTML and CSS - Part 5", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 5.mp4" },
          { id: "8", title: "What is HTML and CSS - Part 6", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 6.mp4" },
          { id: "9", title: "What is HTML and CSS - Part 7", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 7.mp4" },
          { id: "10", title: "What is HTML and CSS - Part 8", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 8.mp4" },
          { id: "11", title: "What is HTML and CSS - Part 9", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 9.mp4" },
          { id: "12", title: "What is HTML and CSS - Part 10", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 10.mp4" },
          { id: "13", title: "What is HTML and CSS - Part 11", duration: "15 min", youtubeUrl: "/Html And Css/What is HTML and CSS 11.mp4" }
        ]
      },
      {
        id: "java-fundamentals",
        title: "Java Programming Fundamentals",
        description: "Learn Java programming from basics including JDK setup, variables, data types, and core concepts.",
        thumbnail: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=250&fit=crop",
        youtubeUrl: "/videos/1_Java_Introduction.mp4",
        duration: "1h 17m",
        students: 18500,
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
        youtubeUrl: "/videos/Create a Python GPT Chatbot - In Under 4 Minutes.mp4",
        duration: "3m 55s",
        students: 12300,
        rating: 4.9,
        category: "Artificial Intelligence",
        level: "Intermediate",
        lessons: [
          { id: "1", title: "Create a Python GPT Chatbot - In Under 4 Minutes", duration: "4 min", youtubeUrl: "/videos/Create a Python GPT Chatbot - In Under 4 Minutes.mp4" }
        ]
      }
    ];
    
    const users = [
      {
        id: "admin-1",
        email: "admin@admin.com",
        password: "admin123",
        name: "Admin User",
        role: "admin",
        createdAt: new Date()
      },
      {
        id: "user-1",
        email: "user@demo.com",
        password: "user123",
        name: "Demo User",
        role: "user",
        createdAt: new Date()
      }
    ];
    
    writeData('courses.json', courses);
    writeData('users.json', users);
    writeData('progress.json', []);
    writeData('notes.json', []);
    writeData('reviews.json', []);
    writeData('profiles.json', []);
  }
};

// Auth routes
app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body;
  const users = readData('users.json');
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'User already exists' });
  }
  
  const user = { 
    id: Date.now().toString(), 
    email, 
    password, 
    name, 
    role: email === 'admin@admin.com' ? 'admin' : 'user',
    createdAt: new Date() 
  };
  users.push(user);
  writeData('users.json', users);
  
  res.status(201).json({ message: 'User created successfully', userId: user.id });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const users = readData('users.json');
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  res.json({ message: 'Login successful', userId: user.id, user: { name: user.name, email: user.email } });
});

// Course routes
app.get('/api/courses', (req, res) => {
  const courses = readData('courses.json');
  res.json(courses);
});

app.get('/api/courses/:id', (req, res) => {
  const courses = readData('courses.json');
  const course = courses.find(c => c.id === req.params.id);
  
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }
  
  res.json(course);
});

app.post('/api/courses', (req, res) => {
  const courses = readData('courses.json');
  const course = { ...req.body, id: req.body.id || Date.now().toString() };
  courses.push(course);
  writeData('courses.json', courses);
  res.status(201).json(course);
});

// Progress routes
app.get('/api/progress/:userId', (req, res) => {
  const progress = readData('progress.json');
  const userProgress = progress.filter(p => p.userId === req.params.userId);
  res.json(userProgress);
});

app.post('/api/progress', (req, res) => {
  const { userId, courseId, lessonId, progress, watchTime, totalTime, currentTime, lastWatched } = req.body;
  const progressData = readData('progress.json');
  
  const existingIndex = progressData.findIndex(p => 
    p.userId === userId && p.courseId === courseId && p.lessonId === lessonId
  );
  
  const progressRecord = {
    id: existingIndex >= 0 ? progressData[existingIndex].id : Date.now().toString(),
    userId, courseId, lessonId, progress, watchTime, totalTime,
    currentTime: currentTime || watchTime,
    lastWatched: lastWatched || new Date(),
    completed: progress >= 90,
    updatedAt: new Date()
  };
  
  if (existingIndex >= 0) {
    progressData[existingIndex] = progressRecord;
  } else {
    progressData.push(progressRecord);
  }
  
  writeData('progress.json', progressData);
  res.json(progressRecord);
});

// Notes routes
app.get('/api/notes/:userId/:courseId', (req, res) => {
  const notes = readData('notes.json');
  const userNotes = notes.filter(n => 
    n.userId === req.params.userId && n.courseId === req.params.courseId
  ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(userNotes);
});

app.post('/api/notes', (req, res) => {
  const notes = readData('notes.json');
  const note = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  notes.push(note);
  writeData('notes.json', notes);
  res.status(201).json(note);
});

app.put('/api/notes/:id', (req, res) => {
  const notes = readData('notes.json');
  const index = notes.findIndex(n => n.id === req.params.id);
  
  if (index >= 0) {
    notes[index] = { ...notes[index], ...req.body, updatedAt: new Date() };
    writeData('notes.json', notes);
    res.json(notes[index]);
  } else {
    res.status(404).json({ error: 'Note not found' });
  }
});

app.delete('/api/notes/:id', (req, res) => {
  const notes = readData('notes.json');
  const filtered = notes.filter(n => n.id !== req.params.id);
  writeData('notes.json', filtered);
  res.json({ message: 'Note deleted successfully' });
});

// Reviews routes
app.get('/api/reviews/:courseId', (req, res) => {
  const reviews = readData('reviews.json');
  const courseReviews = reviews.filter(r => r.courseId === req.params.courseId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(courseReviews);
});

app.post('/api/reviews', (req, res) => {
  const reviews = readData('reviews.json');
  const review = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date()
  };
  reviews.push(review);
  writeData('reviews.json', reviews);
  res.status(201).json(review);
});

// Profile routes
app.get('/api/profile/:userId', (req, res) => {
  const profiles = readData('profiles.json');
  const profile = profiles.find(p => p.userId === req.params.userId);
  
  if (!profile) {
    // Return comprehensive default profile
    const defaultProfile = {
      userId: req.params.userId,
      firstName: 'Darpan Narendra',
      lastName: 'Shinde',
      title: 'Full Stack Developer',
      bio: 'Passionate about learning new technologies and building innovative solutions.',
      location: 'Maharashtra, India',
      phone: '+91 9876543210',
      email: '',
      dateOfBirth: '1995-06-15',
      gender: 'Male',
      education: 'Bachelor of Engineering in Computer Science',
      experience: '2+ years in Web Development',
      company: 'Tech Solutions Pvt Ltd',
      jobTitle: 'Software Developer',
      yearsOfExperience: 2,
      skills: ['React.js', 'Node.js', 'JavaScript', 'TypeScript', 'Python', 'MongoDB'],
      certifications: ['AWS Cloud Practitioner', 'React Developer Certification'],
      languages: ['English', 'Hindi', 'Marathi'],
      linkedinProfile: 'https://linkedin.com/in/darpan-shinde',
      githubProfile: 'https://github.com/darpan-shinde',
      portfolioWebsite: 'https://darpanshinde.dev',
      timezone: 'Asia/Kolkata',
      interests: ['Web Development', 'Machine Learning', 'Open Source', 'Photography'],
      address: {
        street: '123 Tech Street',
        city: 'Pune',
        state: 'Maharashtra',
        zipCode: '411001',
        country: 'India'
      },
      emergencyContact: {
        name: 'Narendra Shinde',
        relationship: 'Father',
        phone: '+91 9876543211'
      },
      socialMedia: {
        twitter: '@darpan_dev',
        instagram: '@darpan.codes'
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    return res.json(defaultProfile);
  }
  
  res.json(profile);
});

app.put('/api/profile/:userId', (req, res) => {
  const profiles = readData('profiles.json');
  const index = profiles.findIndex(p => p.userId === req.params.userId);
  
  const profileData = {
    userId: req.params.userId,
    ...req.body,
    updatedAt: new Date()
  };
  
  if (index >= 0) {
    profiles[index] = { ...profiles[index], ...profileData };
  } else {
    profiles.push({ ...profileData, createdAt: new Date() });
  }
  
  writeData('profiles.json', profiles);
  res.json(profileData);
});

// OpenAI Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful learning assistant for an online education platform. Help users with course recommendations, programming questions, and learning guidance. Be concise and friendly.'
          },
          {
            role: 'user',
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });
    
    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';
    res.json({ response: aiResponse });
    
  } catch (error) {
    console.error('OpenAI API Error:', error);
    res.status(500).json({ error: 'Failed to get AI response' });
  }
});

initData();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Data will be saved to ./server/data/ folder');
});