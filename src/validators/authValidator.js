import * as yup from 'yup'
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/

export const loginSchema = yup.object({
  email: yup.string().email('Email invalide').required('Email obligatoire'),
  password: yup
    .string()
    .required('Mot de passe obligatoire')
    .matches(
      passwordRegex,
      'Le mot de passe doit contenir au moins : 1 Majuscule, 1 miniscule, 1 chiffre, 1 caractère spéciale',
    ),
})

export const emailSchema = yup.object({
  email: yup.string().email('Email invalide').required('Email obligatoire'),
})

export const registerSchema = yup.object({
  firstname: yup
    .string()
    .min(1, 'Le prénom doit avoir au moins 1 caractère')
    .required('Prénom obligatoire'),
  lastname: yup
    .string()
    .min(1, 'Le nom doit avoir au moins 1 caractère')
    .required('Nom obligatoire'),
  email: yup.string().email('Email invalide').required('Email obligatoire'),
  password: yup
    .string()
    .required('Mot de passe obligatoire')
    .matches(
      passwordRegex,
      'Le mot de passe doit contenir au moins : 1 Majuscule, 1 miniscule, 1 chiffre, 1 caractère spéciale',
    ),
  confirm_password: yup
    .string()
    .required('Confirmation de Mot de passe obligatoire')
    .oneOf([yup.ref('password')], 'Les mots de passe ne correspondent pas'),
})

export const resetPasswordSchema = yup.object({
  password: yup
    .string()
    .required('Mot de passe obligatoire')
    .matches(
      passwordRegex,
      'Le mot de passe doit contenir au moins : 1 Majuscule, 1 miniscule, 1 chiffre, 1 caractère spéciale',
    ),
  confirm_password: yup
    .string()
    .required('Confirmation de Mot de passe obligatoire')
    .oneOf([yup.ref('password')], 'Les mots de passe ne correspondent pas'),
})

export const OtpSchema = yup.object({
  optcode: yup
    .string()
    .min(5, 'Le code OTP doit avoir au moins 5 caractères')
    .max(5, 'Le code OTP doit avoir au moins 5 caractères')
    .required('OTP obligatoire'),
  token: yup.string().required('Information de confirmation invalide'),
})
