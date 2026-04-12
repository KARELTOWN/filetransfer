<script setup>
import { reactive } from 'vue';
const form = reactive({
    email: '',
    password: '',
    confirm_password: '',
    firstname: '',
    lastname: ''
})
import AuthLayout from '@/layout/AuthLayout.vue';

import useAuth from '@/composables/useAuth';
const { register, validationErrors } = useAuth()
import YupValidationError from '@/components/YupValidationError.vue';

const submitForm = () => {
    register(form)
}

</script>

<template>
    <AuthLayout>
        <template #pageTitle>Inscription</template>
        <template #form>
            <form @submit.prevent="submitForm" class="shadow-sm p-5">
                <div class="row">
                    <div class="col-lg-12">
                        <input type="text" class="form-control mb-3" placeholder="Nom" v-model="form.lastname">
                        <YupValidationError :key_name="validationErrors.lastname"></YupValidationError>
                    </div>

                    <div class="col-lg-12">
                        <input type="text" class="form-control mb-3" placeholder="Prénom" v-model="form.firstname">
                        <YupValidationError :key_name="validationErrors.firstname"></YupValidationError>

                    </div>


                    <div class="col-lg-12">
                        <input type="email" class="form-control mb-3" placeholder="Adresse email" v-model="form.email">
                        <YupValidationError :key_name="validationErrors.email"></YupValidationError>

                    </div>

                    <div class="col-lg-6 col-12">
                        <input type="password" class="form-control mb-3" placeholder="Mot de passe"
                            v-model="form.password">
                        <YupValidationError :key_name="validationErrors.password"></YupValidationError>

                    </div>

                    <div class="col-lg-6 col-12">
                        <input type="password" class="form-control mb-3" placeholder="Confirmer le Mot de de passe"
                            v-model="form.confirm_password">
                        <YupValidationError :key_name="validationErrors.confirm_password"></YupValidationError>

                    </div>

                    <div class="col-lg-12">
                        <button class="btn btn-primary" type="submit">S'inscrire</button>
                    </div>
                </div>

                <div class="text-end">
                    <span>Déjà un compte ? <a href="/login"> Connectez-vous ici</a></span>
                </div>


            </form>
            
        </template>

    </AuthLayout>


</template>