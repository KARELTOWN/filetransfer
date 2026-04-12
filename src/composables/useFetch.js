import { getFromLocalStorage, removeFromLocalStorage } from '@/utils/localStorageManager'

export default function useFetch() {
  const apiUrl = import.meta.env.VITE_API_URL
  const fetchPost = async (endPoint, data) => {
    const response = await fetch(`${apiUrl}/${endPoint}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getFromLocalStorage('transferFileAppToken')}`,
      },
      method: 'POST',
      body: JSON.stringify(data),
    })
    if (response.status === 401) {
      removeFromLocalStorage('transferFileAppToken')
    }
    return response
  }

  const fetchPostFile = async (endPoint, data) => {
    const response = await fetch(`${apiUrl}/${endPoint}`, {
      headers: {
        Authorization: `Bearer ${getFromLocalStorage('transferFileAppToken')}`,
      },
      method: 'POST',
      body: data,
    })
    if (response.status === 401) {
      removeFromLocalStorage('transferFileAppToken')
    }
    return response
  }

  const fetchGet = async (endPoint) => {
    const response = await fetch(`${apiUrl}/${endPoint}`, {
      headers: {
        Authorization: `Bearer ${getFromLocalStorage('transferFileAppToken')}`,
      },
    })
    if (response.status === 401) {
      removeFromLocalStorage('transferFileAppToken')
    }
    return response
  }

  const fetchDelete = async (endPoint, data) => {
    const response = await fetch(`${apiUrl}/${endPoint}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${getFromLocalStorage('transferFileAppToken')}`,
      },
    })
    if (response.status === 401) {
      removeFromLocalStorage('transferFileAppToken')
    }
    return response
  }

  const fetchUpdate = async (endPoint, data) => {
    const response = await fetch(`${apiUrl}/${endPoint}`, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getFromLocalStorage('transferFileAppToken')}`,
      },
    })
    if (response.status === 401) {
      removeFromLocalStorage('transferFileAppToken')
    }
    return response
  }

  return {
    fetchPost,
    fetchGet,
    fetchDelete,
    fetchUpdate,
    fetchPostFile,
  }
}
