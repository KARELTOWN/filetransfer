<script setup>
import { onMounted, reactive, watch } from 'vue';
import { useRoute } from 'vue-router';
import AuthLayout from '@/layout/AuthLayout.vue';
import YupValidationError from '@/components/YupValidationError.vue';
import useAuth from '@/composables/useAuth';

const route = useRoute()
const form = reactive({
    optcode: '',
    token: ''
})

const { confirmRegister, validationErrors } = useAuth()

onMounted(() => {
    const safe = route.query.tk.replace(/ /g, "+");
    form.token = safe
})

const submitForm = () => {
    confirmRegister(form)
}

watch(() => form.optcode, (newVal) => {
    newVal = newVal.toString()
    if (newVal.length > 5) {
        form.optcode = parseInt(newVal.slice(0, 5))
    }
})
</script>

<template>
    <AuthLayout>
        <template #pageTitle>Confirmation d'inscription</template>
        <template #form>
            <form @submit.prevent="submitForm" class="shadow-sm p-5">
                <div class="row">
                    <div class="col-lg-12">
                        <input type="text" class="form-control mb-3" placeholder="Code de confirmation"
                            v-model="form.optcode">
                        <YupValidationError :key_name="validationErrors.optcode"></YupValidationError>
                    </div>

                    <div class="col-lg-12 mt-4">
                        <button class="btn btn-primary" type="submit">Vérifier mon compte</button>
                    </div>
                </div>
            </form>
        </template>

    </AuthLayout>


</template>