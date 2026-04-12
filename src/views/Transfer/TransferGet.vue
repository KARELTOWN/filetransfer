<script setup>
import { onMounted, reactive } from 'vue';
import { useRoute } from 'vue-router';
import useAuth from '@/composables/useAuth';
const { isConnected, } = useAuth()
import useTransfer from '@/composables/useTransfer';
import DownloadFileAuthModal from '@/components/transfer/DownloadFileAuthModal.vue';
import ListTransferFiles from '@/components/transfer/ListTransferFiles.vue';
import { ref } from 'vue';
const { createDownloadToken, getTransferFiles, files, downloadFile } = useTransfer()
const route = useRoute()
const form = reactive({
    email: '',
    password: '',
    transfer_id: ''
})


onMounted(() => {
    form.transfer_id = route.query.tid || ''
    if (isConnected()) {
        handleDownloadToken()
    }
    else {
        document.getElementById('modalBtn').click()
    }
})

const handleDownloadToken = async () => {
    const token = await createDownloadToken(form)
    if (token) {
        await fetchFiles(token)
    }
}

const tokenDownload = ref('')
const fetchFiles = async (token) => {
    tokenDownload.value = token
    await getTransferFiles({ transfer_id: form.transfer_id, downloadToken: token })
}

const fetchFile = async (file_data) => {
    await downloadFile({ transfer_id: form.transfer_id, downloadToken: tokenDownload.value, file_id: file_data.file_id }, file_data.filename)
}

</script>
<template>
    <div class="container mt-5">
        <h2 class="mb-4 text-center">Téléchargement de fichiers</h2>
        <DownloadFileAuthModal @get-files="fetchFiles" />
        <ListTransferFiles :files="files" @download="fetchFile" />
        <button type="button" id="modalBtn" class="btn btn-primary" data-bs-toggle="modal" v-show="false"
            data-bs-target="#staticBackdrop">
            Launch static backdrop modal
        </button>
    </div>
</template>
