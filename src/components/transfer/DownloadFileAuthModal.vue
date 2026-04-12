<script setup>
import { onMounted, reactive } from 'vue';
import useTransfer from '@/composables/useTransfer';
import YupValidationError from '@/components/YupValidationError.vue';
import { useRoute } from 'vue-router';


const route = useRoute()
const emit = defineEmits(['get-files'])
const form = reactive({
    email: '',
    password: '',
    transfer_id: ''
})

onMounted(() => {
    form.transfer_id = route.query.tid || ''
})

const { createDownloadToken, validationErrors } = useTransfer()

const submitForm = async () => {

    const token = await createDownloadToken(form)
    if (token) {
        emit('get-files', token)
        document.getElementById('modalBtn').click()
    }

}
</script>

<template>
    <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1"
        aria-labelledby="staticBackdropLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="staticBackdropLabel">Téléchargement</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form @submit.prevent="submitForm" class="shadow-sm p-5">
                        <div class="row">

                            <div class="col-lg-12">
                                <input type="email" class="form-control mb-3" placeholder="Adresse email"
                                    v-model="form.email">
                                <YupValidationError :key_name="validationErrors.email"></YupValidationError>
                            </div>

                            <div class="col-lg-12">
                                <input type="password" class="form-control mb-3" placeholder="Mot de passe"
                                    v-model="form.password">
                                <YupValidationError :key_name="validationErrors.password"></YupValidationError>

                            </div>
                            <YupValidationError :key_name="validationErrors.transfer_id"></YupValidationError>


                            <div class="col-lg-12 mt-4">
                                <button class="btn btn-primary" type="submit">Récupérer les fichiers</button>
                            </div>

                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">FERMER</button>
                </div>
            </div>
        </div>
    </div>
</template>