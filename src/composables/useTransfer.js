import useFetch from './useFetch'
import * as yup from 'yup'
import { saveAs } from 'file-saver'

const fetchData = useFetch()
import { transfertCreateSchema } from '@/validators/transferValidator.js'
import { handleApiError } from '@/utils/handleApiError'
import { ref } from 'vue'
import { notifySuccess } from '@/utils/notificationToast'
export default function useTransfer() {
  const validationErrors = ref({})
  const createTransfer = async (data, files) => {
    try {
      validationErrors.value = {}
      const payload = await transfertCreateSchema.validate(data, { abortEarly: false })

      const newForm = new FormData()
      payload.receivers.forEach((email) => {
        newForm.append('receivers[]', email)
      })
      newForm.append('timeout', payload.timeout)
      newForm.append('title', payload.title)
      newForm.append('description', payload.description)
      newForm.append('password', payload.password)
      for (let i = 0; i < files.length; i++) {
        newForm.append('files', files[i])
      }

      const response = await fetchData.fetchPostFile('transfer/upload', newForm)
      const resultJSON = await response.json()
      if (response.ok) {
        notifySuccess('Fichier(s) transféré(s)')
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
  const files = ref([])

  const createDownloadToken = async (data) => {
    try {
      validationErrors.value = {}
      console.log('form data', data)

      const response = await fetchData.fetchPost('transfer/login', data)
      const resultJSON = await response.json()
      if (response.ok) {
        console.log('downloadToken', resultJSON?.token)
        return resultJSON?.token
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
      console.log('error', error)
    }
  }

  const getTransferFiles = async (data) => {
    try {
      validationErrors.value = {}
      const response = await fetchData.fetchPost('transfer/get_files', data)
      const resultJSON = await response.json()
      if (response.ok) {
        files.value = resultJSON.data
        notifySuccess('Fichiers récupérés')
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

  const downloadFile = async (data, filename = 'downloaded_file') => {
    try {
      validationErrors.value = {}
      const response = await fetchData.fetchPost('transfer/download_file', data)
      console.log('response', response.ok)
      if (response.ok) {
        const blob = await response.blob()
        const contentDisposition = response.headers.get('Content-Disposition')
        if (contentDisposition && contentDisposition.includes('filename=')) {
          filename = contentDisposition.split('filename=')[1].replace(/"/g, '').trim()
        }

        saveAs(blob, filename)
        return
      }
    } catch (error) {
      console.error(error)
    }
  }

  return {
    createTransfer,
    validationErrors,
    createDownloadToken,
    getTransferFiles,
    files,
    downloadFile,
  }
}
