import axios from "axios"
const baseUrl = 'http://localhost:3001/persons'

const getAll = () => {
    const request = axios.get(baseUrl)
    return request.then(reponse => reponse.data)
}

const create = newObject => {
    const request = axios.post(baseUrl, newObject)
    return request.then(response => response.data)
}

//toto prostre odstrani tu danou vec z url cely
const remove = (id) => {
    return axios.delete(`${baseUrl}/${id}`)

}

export default {getAll,create,remove}