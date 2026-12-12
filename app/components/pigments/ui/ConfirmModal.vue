<script setup lang="ts">
const { confirmDialog, resolveConfirm } = usePigmentsUi()
</script>

<template>
    <PigmentsUiBaseModal :open="confirmDialog.isOpen" panel-class="max-w-md p-5" @close="resolveConfirm(false)">
        <h3 class="text-lg font-bold mb-2">
            {{ confirmDialog.title }}
        </h3>
        <p class="text-sm text-app-text-secondary leading-relaxed mb-6">
            {{ confirmDialog.message }}
        </p>
        <div class="flex justify-end gap-2">
            <PigmentsUiBaseButton @click="resolveConfirm(false)">
                {{ confirmDialog.cancelText }}
            </PigmentsUiBaseButton>
            <PigmentsUiBaseButton icon="material-symbols:delete-rounded" @click="resolveConfirm(true)">
                <span>{{ confirmDialog.confirmText }}</span>
            </PigmentsUiBaseButton>
        </div>
    </PigmentsUiBaseModal>
</template>