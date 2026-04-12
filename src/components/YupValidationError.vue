<script setup>
defineProps({
    key_name: String,
})
</script>
<template>
    <div v-if="key_name" class="text-danger fst-italic">{{ key_name }}
    </div>
</template>