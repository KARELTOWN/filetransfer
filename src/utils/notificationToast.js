import { toast } from 'vue3-toastify'

export const notifySuccess = (msg) => {
  toast(msg, {
    autoClose: 1000,
    position: toast.POSITION.BOTTOM_RIGHT,
    type: toast.TYPE.SUCCESS,
  })
}

export const notifyError = (msg) => {
  toast(msg, {
    autoClose: 1000,
    position: toast.POSITION.BOTTOM_RIGHT,
    type: toast.TYPE.ERROR,
  })
}

export const notifyInfo = (msg) => {
  toast(msg, {
    autoClose: 1000,
    position: toast.POSITION.BOTTOM_RIGHT,
    type: toast.TYPE.INFO,
  })
}
