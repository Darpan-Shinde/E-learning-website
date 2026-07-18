// Quick test to verify backend is working
const testBackend = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/courses');
    const data = await response.json();
    console.log('✅ Backend is working!');
    console.log('Courses loaded:', data.length);
  } catch (error) {
    console.log('❌ Backend not running. Please run: npm run server');
  }
};

testBackend();