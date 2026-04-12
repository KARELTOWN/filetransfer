<script setup lang="ts">
import { reactive, ref } from 'vue';
import useTransfer from '@/composables/useTransfer';
const { createTransfer, validationErrors } = useTransfer()
import RequiredSpan from '../ui/RequiredSpan.vue';
import YupValidationError from '../YupValidationError.vue';
import { notifyInfo } from '@/utils/notificationToast';
const form = reactive({
    receivers: [],
    timeout: 30,
    description: '',
    title: 'Transfer',
    password: '',
})
const files = ref([])
const receivers = ref('')
const resetForm = () => {
    form.receivers = []
    form.timeout = 30,
        form.description = ''
    form.title = 'Transfer'
    form.password = ''
    receivers.value = ''
    document.getElementById("fileInput").value = ''
}
const handleSubmit = async () => {
    if (files.value.length == 0) {
        notifyInfo("Un fichier est obligatoire")
        return
    }
    try {
        form.receivers = receivers.value.split(',')
        for (let i = 0; i < form.receivers.length; i++) {
            form.receivers[i] = form.receivers[i].trim()
        }
        console.log('receivers', form.receivers)
        await createTransfer(form, files.value)
        resetForm()
        console.log('Form submitted');
    }
    catch (err) {
        console.error(err)
    }

}

const handleFiles = (e) => {
    files.value = e.target.files
}
</script>

<template>
    <form id="uploadForm" @submit.prevent="handleSubmit">
        <div class="row">
            <div class="col-lg-12 mb-3">
                <label for="receivers">Destinataire(s)
                    <RequiredSpan />
                </label>
                <textarea rows="2" name="receivers" id="receivers" class="form-control" v-model="receivers"></textarea>
                <div v-for="(receiver, index) in form.receivers" :key="index">
                    <YupValidationError :key_name="validationErrors[`receivers[${index}]`]"></YupValidationError>
                </div>
                <YupValidationError :key_name="validationErrors?.receivers"></YupValidationError>

            </div>

            <div class="col-lg-12 mb-3">
                <label for="title">Titre
                    <RequiredSpan />
                </label>
                <input type="text" id="title" class="form-control" v-model="form.title" />
                <YupValidationError :key_name="validationErrors?.title"></YupValidationError>

            </div>

            <div class="col-lg-12 mb-3">
                <label for="description">Description </label>
                <textarea rows="3" name="description" id="description" class="form-control"
                    v-model="form.description"></textarea>
                <YupValidationError :key_name="validationErrors?.description"></YupValidationError>

            </div>

            <div class="col-lg-12 mb-3">
                <label for="expiration">Délai avant expiration
                    <RequiredSpan />
                </label>
                <input type="number" name="expiration" id="expiration" class="form-control" v-model="form.timeout" />
                <YupValidationError :key_name="validationErrors?.timeout"></YupValidationError>

            </div>

            <div class="col-lg-12 mb-3">
                <label for="password">Mot de passe</label>
                <input type="password" name="password" id="password" class="form-control" v-model="form.password" />
                <YupValidationError :key_name="validationErrors?.password"></YupValidationError>

            </div>

        </div>
        <div class="mb-3">
            <label class="form-label">Choisir un fichier</label>
            <input type="file" class="form-control" id="fileInput" required multiple @change="handleFiles">
        </div>
        <button type="submit" class="btn btn-primary">Envoyer</button>
    </form>

    <div class="progress mt-3 d-none" id="progressBarContainer">
        <div class="progress-bar" id="progressBar" role="progressbar" style="width: 0%">0%</div>
    </div>
</template>