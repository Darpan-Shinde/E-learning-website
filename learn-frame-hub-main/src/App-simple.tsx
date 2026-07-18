import { BrowserRouter, Routes, Route } from "react-router-dom";

const SimpleIndex = () => (
  <div className="p-8">
    <h1 className="text-4xl font-bold">Learning Platform</h1>
    <p className="text-lg mt-4">Welcome to the learning platform!</p>
  </div>
);

const NotFound = () => (
  <div className="p-8">
    <h1 className="text-2xl font-bold">Page not found</h1>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SimpleIndex />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;