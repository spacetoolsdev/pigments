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
        <div class="flex justify-end gap-2.5">
            <button type="button" @click="resolveConfirm(false)"
                class="px-4 py-2 rounded-lg border border-app-border bg-app-bg hover:bg-app-card text-xs font-semibold text-app-text-secondary hover:text-app-text transition-colors cursor-pointer">
                {{ confirmDialog.cancelText }}
            </button>
            <button type="button" @click="resolveConfirm(true)"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500 hover:text-white text-xs font-semibold text-red-400 transition-colors cursor-pointer">
                <Icon name="material-symbols-light:delete-outline-rounded" class="text-base" />
                <span>{{ confirmDialog.confirmText }}</span>
            </button>
        </div>
    </PigmentsUiBaseModal>
</template>