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
                <button type="button" @click="emit('exportJson')"
                    class="flex items-center gap-2 px-3 py-2 rounded-lg border border-app-border bg-app-bg text-xs font-medium text-app-text hover:border-pigments-brand transition-colors cursor-pointer">
                    <Icon name="material-symbols-light:download-rounded" class="text-lg text-app-text-secondary" />
                    <span>{{ $t('pigments.menu.exportJson') }}</span>
                </button>
                <button type="button" @click="emit('importJson')"
                    class="flex items-center gap-2 px-3 py-2 rounded-lg border border-app-border bg-app-bg text-xs font-medium text-app-text hover:border-pigments-brand transition-colors cursor-pointer">
                    <Icon name="material-symbols-light:upload-rounded" class="text-lg text-app-text-secondary" />
                    <span>{{ $t('pigments.menu.importJson') }}</span>
                </button>
            </div>
        </div>

        <div class="space-y-1.5">
            <span class="block text-[10px] font-semibold uppercase tracking-wider text-app-text-secondary">
                {{ $t('pigments.menu.colorFormat') }}
            </span>
            <div class="grid grid-cols-4 gap-2">
                <button v-for="fmt in COLOR_FORMATS" :key="fmt" type="button" @click="setColorFormat(fmt)" :class="[
                    'py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer',
                    colorFormat === fmt
                        ? 'bg-pigments-brand border-pigments-brand text-white'
                        : 'bg-app-bg border-app-border text-app-text'
                ]">
                    {{ fmt }}
                </button>
            </div>
        </div>

        <button type="button" @click="emit('openInstructions')"
            class="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-app-border bg-app-bg text-xs font-semibold text-app-text hover:border-pigments-brand transition-colors cursor-pointer">
            <Icon name="material-symbols-light:info-outline-rounded" class="text-lg" />
            <span>{{ $t('pigments.menu.instructions') }}</span>
        </button>
    </div>
</template>