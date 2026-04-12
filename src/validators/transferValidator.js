import * as yup from 'yup'
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/

export const transfertCreateSchema = yup.object({
  password: yup.string().optional().matches(passwordRegex, {
    message:
      'Le mot de passe doit contenir au moins : 1 Majuscule, 1 miniscule, 1 chiffre, 1 caractère spéciale',
    excludeEmptyString: true,
  }),

  timeout: yup
    .number()
    .min(1, "La durée d'expiration doit être d'au moins une minute")
    .required('La durée de transfer est obligatoire'),
  description: yup.string().optional(),
  title: yup.string().required('Le titre est obligatoire'),
  receivers: yup
    .array()
    .min(1, 'Au moins 1 destinataire est requis')
    .of(yup.string().email('Une adresse email est attendu').required('Email obligatoire')),
})
