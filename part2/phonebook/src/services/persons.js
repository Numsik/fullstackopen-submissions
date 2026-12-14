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
const update = (id,newObject) => {
    const request = axios.put(`${baseUrl}/${id}`,newObject)
    return request.then(response => response.data)
}
export default {getAll,create,remove,update}