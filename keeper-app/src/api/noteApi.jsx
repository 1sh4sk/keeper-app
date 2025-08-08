import { api } from "./api"

export const createNote = (noteData) => {
    return api.post('/createnote', noteData)
}

export const getNote = (id) => {
    return api.get(`/getnote?id=${id}`)
}

export const getAllNotes = () => {
    return api.get('getallnotes')
}

export const updateNote = (id, updatedNoteData) => {
    return api.put(`/updatenote?id={id}`, updatedNoteData)
}

export const deleteNote = (id) => {
    return api.delete(`/deletenote?id=${id}`);
}