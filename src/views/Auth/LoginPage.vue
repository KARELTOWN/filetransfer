<script setup>
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter()
const form = reactive({
    email: '',
    password: ''
})

import useAuth from '@/composables/useAuth';
const { login, validationErrors } = useAuth()
import AuthLayout from '@/layout/AuthLayout.vue';
import YupValidationError from '@/components/YupValidationError.vue';

const submitForm = async () => {
    await login(form)
    router.push({ name: 'IntiateTransfer' })
}
</script>

<template>
    <AuthLayout>
        <template #pageTitle>Connexion</template>
        <template #form>
            <form @submit.prevent="submitForm" class="shadow-sm p-5">
                <div class="row">
                    <div class="col-lg-12">
                        <input type="email" class="form-control mb-3" placeholder="Adresse email" v-model="form.email">
                        <YupValidationError :key_name="validationErrors.email"></YupValidationError>
                    </div>

                    <div class="col-lg-12">
                        <input type="password" class="form-control mb-3" placeholder="Mot de passe"
                            v-model="form.password">
                        <YupValidationError :key_name="validationErrors.password"></YupValidationError>

                    </div>


                    <div class="col-lg-12 mt-4">
                        <button class="btn btn-primary" type="submit">Se connecter</button>
                    </div>

                </div>

                <div class="text-end">
                    <span>Pas de compte ? <a href="/register"> Inscrivez-vous ici</a></span>
                </div>

            </form>
        </template>

    </AuthLayout>


</template>