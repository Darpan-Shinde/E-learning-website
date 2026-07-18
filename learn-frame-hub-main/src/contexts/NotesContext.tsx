import React, { createContext, useContext, useState, useEffect } from 'react';
import { notesAPI } from '@/services/api';

export interface Note {
  id: string;
  courseId: string;
  lessonId: string;
  content: string;
  timestamp: number; // Video timestamp in seconds
  createdAt: Date;
  updatedAt: Date;
}

interface NotesContextType {
  notes: Note[];
  addNote: (courseId: string, lessonId: string, content: string, timestamp: number) => void;
  updateNote: (noteId: string, content: string) => void;
  deleteNote: (noteId: string) => void;
  getNotesForLesson: (courseId: string, lessonId: string) => Note[];
  getNotesForCourse: (courseId: string) => Note[];
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};

export const NotesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const userId = localStorage.getItem('userId') || 'demo-user';

  const addNote = async (courseId: string, lessonId: string, content: string, timestamp: number) => {
    // Validate inputs
    if (!courseId || !lessonId || !content || typeof timestamp !== 'number') {
      throw new Error('Invalid note data');
    }
    
    if (timestamp < 0 || !Number.isFinite(timestamp)) {
      throw new Error('Invalid timestamp');
    }
    
    if (content.length > 1000) {
      throw new Error('Note content too long');
    }
    
    const newNote: Note = {
      id: crypto?.randomUUID?.() || Date.now().toString(),
      courseId,
      lessonId,
      content,
      timestamp,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const originalNotes = notes;
    setNotes(prev => [...prev, newNote]);
    
    try {
      await notesAPI.create({ userId, courseId, lessonId, content, timestamp });
    } catch (error) {
      setNotes(originalNotes);
      console.error('Failed to save note:', error);
      throw new Error('Failed to save note. Please try again.');
    }
  };

  const updateNote = async (noteId: string, content: string) => {
    if (!noteId || !content) {
      throw new Error('Invalid note update data');
    }
    
    const originalNotes = notes;
    setNotes(prev => prev.map(note => 
      note.id === noteId 
        ? { ...note, content, updatedAt: new Date() }
        : note
    ));
    
    try {
      await notesAPI.update(noteId, content);
    } catch (error) {
      setNotes(originalNotes);
      console.error('Failed to update note:', error);
      throw new Error('Failed to update note. Please try again.');
    }
  };

  const deleteNote = async (noteId: string) => {
    if (!noteId) {
      throw new Error('Invalid note ID');
    }
    
    const originalNotes = notes;
    setNotes(prev => prev.filter(note => note.id !== noteId));
    
    try {
      await notesAPI.delete(noteId);
    } catch (error) {
      setNotes(originalNotes);
      console.error('Failed to delete note:', error);
      
      if (error instanceof Error) {
        throw new Error(`Failed to delete note: ${error.message}`);
      }
      throw new Error('Failed to delete note. Please try again.');
    }
  };

  const getNotesForLesson = (courseId: string, lessonId: string) => {
    return notes.filter(note => note.courseId === courseId && note.lessonId === lessonId)
                .sort((a, b) => a.timestamp - b.timestamp);
  };

  const getNotesForCourse = (courseId: string) => {
    return notes.filter(note => note.courseId === courseId)
                .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  };

  // Load notes for current course
  const loadNotesForCourse = async (courseId: string) => {
    // Validate courseId to prevent injection
    if (!courseId || typeof courseId !== 'string' || !/^[a-zA-Z0-9-_]+$/.test(courseId)) {
      throw new Error('Invalid courseId format');
    }
    
    try {
      const response = await notesAPI.getCourseNotes(userId, courseId);
      const courseNotes = response.data.map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt)
      }));
      setNotes(prev => {
        const filtered = prev.filter(n => n.courseId !== courseId);
        return [...filtered, ...courseNotes];
      });
    } catch (error) {
      console.log('Notes not loaded - backend not connected');
    }
  };

  useEffect(() => {
    // Load notes when component mounts - using proper routing
    // This should be handled by parent component passing courseId as prop
    // Removed fragile URL parsing
  }, [userId]);

  return (
    <NotesContext.Provider value={{
      notes,
      addNote,
      updateNote,
      deleteNote,
      getNotesForLesson,
      getNotesForCourse
    }}>
      {children}
    </NotesContext.Provider>
  );
};