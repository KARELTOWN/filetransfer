<script setup>
import { reactive } from 'vue';
const form = reactive({
    email: '',
})
import AuthLayout from '@/layout/AuthLayout.vue';
</script>

<template>
    <AuthLayout>
        <template #pageTitle>Mot de passe oublié</template>
        <template #form>
            <form action="" class="shadow-sm p-5">
                <div class="row">
                    <div class="col-lg-12">
                        <input type="email" class="form-control mb-3" placeholder="Adresse email" v-model="form.email">
                    </div>

                    <div class="col-lg-12">
                        <button class="btn btn-primary">Réinitialiser le mot de passe</button>
                    </div>
                </div>

                <div class="text-end">
                    <span><a href="/login"> Connectez-vous ici</a></span>
                </div>
            </form>
        </template>

    </AuthLayout>


</template>