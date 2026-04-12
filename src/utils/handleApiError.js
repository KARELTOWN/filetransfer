import { notifyError } from './notificationToast'

export const handleApiError = (resultJSON, status) => {
  console.log('Erreur API:', resultJSON, 'Status:', status)
  if (status === 422) {
    if (resultJSON.errors && resultJSON.errors.length > 0) {
      let validationErrors = {}
      resultJSON.errors.forEach((err) => {
        validationErrors[err.path] = err.msg
      })
      return validationErrors
    }
  } else if (status === 401) {
    notifyError('Accès non autorisé')
  } else if (status === 403) {
    notifyError(resultJSON.data?.message)
    console.log('Erreur de connexion:', resultJSON.data?.message)
  } else {
    notifyError('Une erreur est survenue')
  }
}
