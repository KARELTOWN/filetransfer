<script setup lang="ts">
import TransferLayout from '@/layout/TransferLayout.vue';
import FileTransfer from '@/components/transfer/FileTransfer.vue';
import TransferList from '@/components/transfer/TransferList.vue';
</script>

<template>
    <TransferLayout>
        <template #fileTransfer>
            <FileTransfer />
        </template>
        <template #transferList>
            <TransferList />
        </template>
    </TransferLayout>
</template>