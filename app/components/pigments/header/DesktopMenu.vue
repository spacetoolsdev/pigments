<script setup lang="ts">
const emit = defineEmits<{
    exportJson: []
    importJson: []
    openInstructions: []
}>()

const { colorFormat, setColorFormat } = usePigments()

const menuRef = ref<HTMLElement | null>(null)
const activeMenu = ref<'export' | 'format' | null>(null)

const toggleMenu = (menu: 'export' | 'format') => {
    activeMenu.value = activeMenu.value === menu ? null : menu
}

const handleSelectFormat = (fmt: ColorFormat) => {
    setColorFormat(fmt)
    activeMenu.value = null
}

const handleExportJson = () => {
    emit('exportJson')
    activeMenu.value = null
}

const handleImportJson = () => {
    emit('importJson')
    activeMenu.value = null
}

const handleOpenInstructions = () => {
    emit('openInstructions')
    activeMenu.value = null
}

useClickOutside(menuRef, () => {
    activeMenu.value = null
})
</script>

<template>
    <div ref="menuRef" class="hidden lg:flex items-center gap-2">
        <div class="relative">
            <button type="button" @click.stop="toggleMenu('export')" :class="[
                'inline-flex h-9 items-center gap-1.5 px-3 rounded-md border text-xs font-semibold transition-colors cursor-pointer select-none',
                activeMenu === 'export'
                    ? 'border-pigments-brand text-pigments-brand bg-app-card'
                    : 'border-app-border bg-app-bg hover:bg-app-card text-app-text'
            ]">
                <Icon name="material-symbols-light:folder-open-outline-rounded" class="text-lg shrink-0" />
                <span>{{ $t('pigments.menu.export') }}</span>
                <Icon name="material-symbols-light:keyboard-arrow-down-rounded"
                    :class="['text-base transition-transform duration-200', activeMenu === 'export' ? 'rotate-180' : '']" />
            </button>

            <Transition enter-active-class="transition duration-150 ease-out" enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-100 ease-in"
                leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
                <div v-if="activeMenu === 'export'"
                    class="absolute right-0 mt-1.5 w-52 origin-top-right rounded-lg border border-app-border bg-app-card p-1.5 shadow-lg z-50">
                    <button type="button" @click="handleExportJson"
                        class="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium rounded-md text-app-text hover:bg-app-bg transition-colors cursor-pointer text-left">
                        <Icon name="material-symbols-light:download-rounded"
                            class="text-lg text-app-text-secondary shrink-0" />
                        <span>{{ $t('pigments.menu.exportJson') }}</span>
                    </button>
                    <button type="button" @click="handleImportJson"
                        class="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium rounded-md text-app-text hover:bg-app-bg transition-colors cursor-pointer text-left">
                        <Icon name="material-symbols-light:upload-rounded"
                            class="text-lg text-app-text-secondary shrink-0" />
                        <span>{{ $t('pigments.menu.importJson') }}</span>
                    </button>
                </div>
            </Transition>
        </div>

        <div class="relative">
            <button type="button" @click.stop="toggleMenu('format')" :class="[
                'inline-flex h-9 items-center gap-1.5 px-3 rounded-md border text-xs font-semibold transition-colors cursor-pointer select-none',
                activeMenu === 'format'
                    ? 'border-pigments-brand text-pigments-brand bg-app-card'
                    : 'border-app-border bg-app-bg hover:bg-app-card text-app-text'
            ]">
                <Icon name="material-symbols-light:palette-outline-rounded" class="text-lg shrink-0" />
                <span>{{ colorFormat }}</span>
                <Icon name="material-symbols-light:keyboard-arrow-down-rounded"
                    :class="['text-base transition-transform duration-200', activeMenu === 'format' ? 'rotate-180' : '']" />
            </button>

            <Transition enter-active-class="transition duration-150 ease-out" enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-100 ease-in"
                leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
                <div v-if="activeMenu === 'format'"
                    class="absolute right-0 mt-1.5 w-44 origin-top-right rounded-lg border border-app-border bg-app-card p-1.5 shadow-lg z-50">
                    <span
                        class="block px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-app-text-secondary">
                        {{ $t('pigments.menu.colorFormat') }}
                    </span>
                    <div class="flex flex-col gap-0.5 mt-1">
                        <button v-for="fmt in COLOR_FORMATS" :key="fmt" type="button" @click="handleSelectFormat(fmt)"
                            :class="[
                                'w-full flex items-center justify-between px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer',
                                colorFormat === fmt
                                    ? 'bg-pigments-brand text-white'
                                    : 'text-app-text hover:bg-app-bg'
                            ]">
                            <span>{{ fmt }}</span>
                            <Icon v-if="colorFormat === fmt" name="material-symbols-light:check-rounded"
                                class="text-base" />
                        </button>
                    </div>
                </div>
            </Transition>
        </div>

        <button type="button" @click="handleOpenInstructions"
            class="inline-flex h-9 items-center gap-1.5 px-3 rounded-md border border-app-border bg-app-bg hover:bg-app-card text-xs font-semibold text-app-text transition-colors cursor-pointer select-none">
            <Icon name="material-symbols-light:info-outline-rounded" class="text-lg shrink-0" />
            <span>{{ $t('pigments.menu.instructions') }}</span>
        </button>

        <div class="w-px h-5 bg-app-border mx-1"></div>
    </div>
</template>