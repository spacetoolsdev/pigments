<script setup lang="ts">
const emit = defineEmits<{
    exportJson: []
    importJson: []
    openInstructions: []
    toggleWorkspace: []
}>()

const { colorFormat, setColorFormat } = usePigments()
const { isWorkspaceHidden } = usePigmentsUi()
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

        <PigmentsUiBaseButton block
            :icon="isWorkspaceHidden ? 'material-symbols:visibility-rounded' : 'material-symbols:visibility-off-rounded'"
            :active="isWorkspaceHidden" @click="emit('toggleWorkspace')">
            <span>{{ $t(isWorkspaceHidden ? 'pigments.menu.showPanel' : 'pigments.menu.hidePanel') }}</span>
        </PigmentsUiBaseButton>

        <div class="pt-3 border-t border-app-border flex items-center gap-2">
            <PigmentsCommonLanguageToggle mobile class="flex-1" />
            <PigmentsCommonThemeToggle />
            <PigmentsCommonHomeButton />
            <PigmentsCommonGithubButton />
        </div>
    </div>
</template>