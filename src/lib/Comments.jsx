import api from "./api";

export const getAllComments = () => api.get("/comments")
export const addNewComment = (data) => api.post("/comments", data)
export const deleteComment = (id) => api.delete(`/comments/${id}`)
export const editComment = (id, data) => api.put(`/comments/${id}`, data)