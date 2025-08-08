import { api } from "./api"

export const getUser = (id) => {
    return api.get(`/getuser?id=${id}`)
}

export const updateUser = (id, updatedUserData) => {
    return api.put(`/updateuser?id=${id}`, updatedUserData)
}

export const registerUser = (id, userData) => {
    return api.post(`/createuser?id=${id}`, userData);
}

export const loginUser = () => {
    return api.post(`/loginuser`)
}

export const logoutUser = (id) => {
    return api.get(`/logout?id=${id}`)
}