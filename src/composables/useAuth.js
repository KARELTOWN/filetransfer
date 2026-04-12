import useFetch from './useFetch'
import * as yup from 'yup'
const fetchData = useFetch()
import { loginSchema, registerSchema, OtpSchema } from '@/validators/authValidator.js'
import { handleApiError } from '@/utils/handleApiError'
import { ref } from 'vue'
import { notifySuccess } from '@/utils/notificationToast'
import {
  getFromLocalStorage,
  removeFromLocalStorage,
  saveToLocalStorage,
} from '@/utils/localStorageManager'
export default function useAuth() {
  const validationErrors = ref({})
  const login = async (data) => {
    try {
      validationErrors.value = {}
      const payload = await loginSchema.validate(data, { abortEarly: false })
      const response = await fetchData.fetchPost('login', payload)
      const resultJSON = await response.json()
      if (response.ok) {
        notifySuccess('Connexion réussie')
        console.log('Token reçu:', resultJSON)
        saveToLocalStorage('transferFileAppToken', resultJSON.data.token)
        return
      } else {
        const errorTrack = handleApiError(resultJSON, response.status)
        if (response.status === 422) {
          validationErrors.value = errorTrack
        }
      }
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        error.inner.forEach((err) => {
          validationErrors.value[err.path] = err.message
        })
      }
    }
  }

  const logout = async () => {
    try {
      validationErrors.value = {}
      const response = await fetchData.fetchGet('logout')
      const resultJSON = await response.json()
      if (response.ok) {
        removeFromLocalStorage('transferFileAppToken')
        return
      } else {
        handleApiError(resultJSON, response.status)
      }
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error)
    }
  }

  const register = async (data) => {
    try {
      validationErrors.value = {}
      const payload = await registerSchema.validate(data, { abortEarly: false })
      const response = await fetchData.fetchPost('register', payload)
      const resultJSON = await response.json()
      if (response.ok) {
        notifySuccess('Inscription réussie. Vous avez reçu un email de confirmation.')
        return true
      } else {
        const errorTrack = handleApiError(resultJSON, response.status)
        console.log("Erreur d'inscription:", errorTrack)
        if (response.status === 422) {
          validationErrors.value = errorTrack
        }
      }
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        error.inner.forEach((err) => {
          validationErrors.value[err.path] = err.message
        })
      }
      console.error("Erreur lors de l'inscription:", error)
    }
  }

  const confirmRegister = async (data) => {
    try {
      validationErrors.value = {}
      console.log('Données de confirmation:', data)
      const payload = await OtpSchema.validate(data, { abortEarly: false })
      const response = await fetchData.fetchPost('confirm_register', payload)
      const resultJSON = await response.json()
      if (response.ok) {
        notifySuccess("Confirmation d'inscription réussie. Vous pouvez maintenant vous connecter.")
        return
      } else {
        const errorTrack = handleApiError(resultJSON, response.status)
        if (response.status === 422) {
          validationErrors.value = errorTrack
        }
      }
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        error.inner.forEach((err) => {
          validationErrors.value[err.path] = err.message
        })
      }
    }
  }

  const isConnected = () => {
    return getFromLocalStorage('transferFileAppToken')
  }

  return {
    login,
    validationErrors,
    register,
    confirmRegister,
    logout,
    isConnected,
  }
}
