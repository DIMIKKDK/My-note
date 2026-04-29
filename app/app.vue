<template>
  <UPage>
    <UContainer class="py-8">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold">My Notes</h1>
        <UButton @click="showCreateForm = true" icon="i-heroicons-plus">
          Створити нотатку
        </UButton>
      </div>

      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <UCard v-for="note in notes" :key="note.id" class="p-4">
          <template #header>
            <div class="flex justify-between items-start">
              <p class="text-sm text-gray-500">{{ formatDate(note.updatedAt) }}</p>
              <div class="flex gap-2">
                <UButton size="xs" variant="ghost" @click="editNote(note)">
                  <UIcon name="i-heroicons-pencil" />
                </UButton>
                <UButton size="xs" variant="ghost" color="red" @click="confirmDelete(note.id)">
                  <UIcon name="i-heroicons-trash" />
                </UButton>
              </div>
            </div>
          </template>
          <p class="whitespace-pre-wrap">{{ note.text }}</p>
        </UCard>
      </div>

      <!-- Create/Edit Modal -->
      <UModal v-model="showCreateForm" :ui="{ width: 'sm:max-w-md' }">
        <div class="p-6">
          <h2 class="text-lg font-semibold mb-4">
            {{ editingNote ? 'Редагувати нотатку' : 'Створити нотатку' }}
          </h2>
          <UForm :state="form" @submit="handleSubmit">
            <UFormGroup label="Текст нотатки">
              <UTextarea v-model="form.text" placeholder="Введіть текст нотатки..." rows="6" />
            </UFormGroup>
            <div class="flex gap-3 mt-6">
              <UButton type="submit" :loading="loading">
                {{ editingNote ? 'Зберегти' : 'Створити' }}
              </UButton>
              <UButton variant="ghost" @click="cancelForm">
                Скасувати
              </UButton>
            </div>
          </UForm>
        </div>
      </UModal>

      <!-- Delete Confirmation Modal -->
      <UModal v-model="showDeleteConfirm" :ui="{ width: 'sm:max-w-sm' }">
        <div class="p-6">
          <h2 class="text-lg font-semibold mb-4">Видалити нотатку?</h2>
          <p class="text-gray-600 mb-6">Цю дію неможливо скасувати.</p>
          <div class="flex gap-3">
            <UButton color="red" @click="deleteConfirmed" :loading="loading">
              Видалити
            </UButton>
            <UButton variant="ghost" @click="showDeleteConfirm = false">
              Скасувати
            </UButton>
          </div>
        </div>
      </UModal>
    </UContainer>
  </UPage>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useNotes, type Note } from '../composables/useNotes'

const { notes, addNote, updateNote, deleteNote } = useNotes()

const showCreateForm = ref(false)
const showDeleteConfirm = ref(false)
const editingNote = ref<Note | null>(null)
const deleteId = ref<string>('')
const loading = ref(false)

const form = ref({
  text: ''
})

const formatDate = (date: Date) => {
  return date.toLocaleString('uk-UA')
}

const editNote = (note: Note) => {
  editingNote.value = note
  form.value.text = note.text
  showCreateForm.value = true
}

const cancelForm = () => {
  showCreateForm.value = false
  editingNote.value = null
  form.value.text = ''
}

const handleSubmit = async () => {
  loading.value = true
  try {
    if (editingNote.value) {
      updateNote(editingNote.value.id, form.value.text)
    } else {
      addNote(form.value.text)
    }
    cancelForm()
  } finally {
    loading.value = false
  }
}

const confirmDelete = (id: string) => {
  deleteId.value = id
  showDeleteConfirm.value = true
}

const deleteConfirmed = () => {
  loading.value = true
  try {
    deleteNote(deleteId.value)
    showDeleteConfirm.value = false
    deleteId.value = ''
  } finally {
    loading.value = false
  }
}
</script>
