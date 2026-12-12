<script setup lang="ts">
const emit = defineEmits<{
    exportJson: []
    importJson: []
    openInstructions: []
}>()

const { colorFormat, setColorFormat } = usePigments()
</script>

<template>
    <div class="lg:hidden border-t border-app-border bg-app-card px-6 py-4 space-y-4">
        <div class="space-y-1.5">
            <span class="block text-[10px] font-semibold uppercase tracking-wider text-app-text-secondary">
                {{ $t('pigments.menu.export') }}
            </span>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <PigmentsUiBaseButton block icon="material-symbols:sim-card-download-rounded"
                    @click="emit('exportJson')">
                    <span>{{ $t('pigments.menu.exportJson') }}</span>
                </PigmentsUiBaseButton>
                <PigmentsUiBaseButton block icon="material-symbols:upload-file-rounded" @click="emit('importJson')">
                    <span>{{ $t('pigments.menu.importJson') }}</span>
                </PigmentsUiBaseButton>
            </div>
        </div>

        <div class="space-y-1.5">
            <span class="block text-[10px] font-semibold uppercase tracking-wider text-app-text-secondary">
                {{ $t('pigments.menu.colorFormat') }}
            </span>
            <div class="grid grid-cols-4 gap-2">
                <PigmentsUiBaseButton v-for="fmt in COLOR_FORMATS" :key="fmt" size="sm" block
                    :active="colorFormat === fmt" @click="setColorFormat(fmt)">
                    {{ fmt }}
                </PigmentsUiBaseButton>
            </div>
        </div>

        <PigmentsUiBaseButton block icon="material-symbols:info-rounded" @click="emit('openInstructions')">
            <span>{{ $t('pigments.menu.instructions') }}</span>
        </PigmentsUiBaseButton>
    </div>
</template>