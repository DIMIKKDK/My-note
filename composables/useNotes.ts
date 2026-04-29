import { ref, onMounted, readonly } from 'vue'

export interface Note {
  id: string
  text: string
  createdAt: Date
  updatedAt: Date
}

const notes = ref<Note[]>([])

const loadNotes = () => {
  const stored = localStorage.getItem('my-notes')
  if (stored) {
    notes.value = JSON.parse(stored).map((note: any) => ({
      ...note,
      createdAt: new Date(note.createdAt),
      updatedAt: new Date(note.updatedAt)
    }))
  }
}

const saveNotes = () => {
  localStorage.setItem('my-notes', JSON.stringify(notes.value))
}

export const useNotes = () => {
  onMounted(() => {
    loadNotes()
  })

  const addNote = (text: string) => {
    const note: Note = {
      id: Date.now().toString(),
      text,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    notes.value.push(note)
    saveNotes()
  }

  const updateNote = (id: string, text: string) => {
    const note = notes.value.find(n => n.id === id)
    if (note) {
      note.text = text
      note.updatedAt = new Date()
      saveNotes()
    }
  }

  const deleteNote = (id: string) => {
    notes.value = notes.value.filter(n => n.id !== id)
    saveNotes()
  }

  return {
    notes: readonly(notes),
    addNote,
    updateNote,
    deleteNote
  }
}