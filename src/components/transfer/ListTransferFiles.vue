<script setup>
defineProps({
    files: {
        type: Array,
        required: true
    }
})
defineEmits(['download'])
</script>
<template>
    <div class="row" v-if="files && Array.isArray(files)">
        <div class="col-lg-3 gap-3" v-for="(file, index) in files" :key="index">
            <div class="d-flex flex-column justify-content-center shadow-sm p-3 file-container"
                @click="$emit('download', {file_id: file.id, filename: file.original_name})">
                <img src="@/assets/images/file.svg" width="50" alt="file image">
                <p class="text-muted">{{ file.original_name }}</p>
            </div>

        </div>
    </div>
</template>
<style scoped>
.file-container {
    cursor: pointer;
}
</style>