import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useNotes } from '@/contexts/NotesContext';
import { FileText, Plus, Edit2, Trash2, Clock } from 'lucide-react';

interface NotesPanelProps {
  courseId: string;
  lessonId: string;
  currentTime?: number;
}

export const NotesPanel: React.FC<NotesPanelProps> = ({ 
  courseId, 
  lessonId, 
  currentTime = 0 
}) => {
  const { getNotesForLesson, addNote, updateNote, deleteNote } = useNotes();
  const [noteState, setNoteState] = useState({
    isAdding: false,
    editingId: null as string | null,
    content: ''
  });
  
  const notes = getNotesForLesson(courseId, lessonId);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAddNote = () => {
    if (noteState.content.trim()) {
      addNote(courseId, lessonId, noteState.content.trim(), currentTime);
      setNoteState({ isAdding: false, editingId: null, content: '' });
    }
  };

  const handleUpdateNote = (noteId: string) => {
    if (noteState.content.trim()) {
      updateNote(noteId, noteState.content.trim());
      setNoteState({ isAdding: false, editingId: null, content: '' });
    }
  };

  const startEditing = (noteId: string, content: string) => {
    setNoteState({ isAdding: false, editingId: noteId, content });
  };

  const cancelEditing = () => {
    setNoteState({ isAdding: false, editingId: null, content: '' });
  };

  return (
    <Card className="touch-manipulation">
      <CardHeader>
        <CardTitle className="text-lg flex items-center justify-between">
          <div className="flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            Notes ({notes.length})
          </div>
          <Button
            size="sm"
            onClick={() => setNoteState(prev => ({ ...prev, isAdding: true }))}
            disabled={noteState.isAdding || noteState.editingId !== null}
            className="touch-manipulation min-h-[36px]"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Note
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add Note Form */}
        {isAdding && (
          <div className="space-y-3 p-3 border rounded-lg bg-muted/20">
            <div className="flex items-center text-sm text-muted-foreground">
              <Clock className="h-4 w-4 mr-1" />
              At {formatTime(currentTime)}
            </div>
            <Textarea
              placeholder="Add your note here..."
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              className="min-h-[80px] touch-manipulation"
              autoFocus
            />
            <div className="flex space-x-2">
              <Button 
                size="sm" 
                onClick={handleAddNote}
                disabled={!noteContent.trim()}
                className="touch-manipulation min-h-[36px]"
              >
                Save Note
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                onClick={cancelEditing}
                className="touch-manipulation min-h-[36px]"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Notes List */}
        {notes.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No notes yet</p>
            <p className="text-sm">Add notes while watching to remember key points</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notes.map((note) => (
              <div key={note.id} className="p-3 border rounded-lg hover:bg-muted/20 transition-colors">
                {editingId === note.id ? (
                  <div className="space-y-3">
                    <Textarea
                      value={noteContent}
                      onChange={(e) => setNoteContent(e.target.value)}
                      className="min-h-[80px] touch-manipulation"
                      autoFocus
                    />
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        onClick={() => handleUpdateNote(note.id)}
                        disabled={!noteContent.trim()}
                        className="touch-manipulation min-h-[36px]"
                      >
                        Update
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={cancelEditing}
                        className="touch-manipulation min-h-[36px]"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        {formatTime(note.timestamp)}
                      </Badge>
                      <div className="flex space-x-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => startEditing(note.id, note.content)}
                          className="h-8 w-8 p-0 touch-manipulation"
                        >
                          <Edit2 className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => deleteNote(note.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive touch-manipulation"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm whitespace-pre-wrap">{note.content}</p>
                    <div className="text-xs text-muted-foreground mt-2">
                      {note.createdAt.toLocaleDateString()} at {note.createdAt.toLocaleTimeString()}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};