<script setup lang="ts">
const emit = defineEmits<{
    exportJson: []
    importJson: []
    openInstructions: []
}>()

const { colorFormat, setColorFormat } = usePigments()
const { isWorkspaceHidden, toggleWorkspace } = usePigmentsUi()

const menuRef = ref<HTMLElement | null>(null)
const activeMenu = ref<'export' | 'format' | null>(null)
let closeTimeout: ReturnType<typeof setTimeout> | null = null

const openMenu = (menu: 'export' | 'format') => {
    if (closeTimeout) clearTimeout(closeTimeout)
    activeMenu.value = menu
}

const closeMenu = () => {
    closeTimeout = setTimeout(() => {
        activeMenu.value = null
    }, 150)
}

const toggleMenu = (menu: 'export' | 'format') => {
    if (closeTimeout) clearTimeout(closeTimeout)
    activeMenu.value = activeMenu.value === menu ? null : menu
}

const handlePointerEnter = (event: PointerEvent, menu: 'export' | 'format') => {
    if (event.pointerType === 'mouse') {
        openMenu(menu)
    }
}

const handlePointerLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
        closeMenu()
    }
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

onUnmounted(() => {
    if (closeTimeout) clearTimeout(closeTimeout)
})
</script>

<template>
    <div ref="menuRef" class="hidden lg:flex items-center gap-2">
        <div class="relative" @pointerenter="handlePointerEnter($event, 'export')" @pointerleave="handlePointerLeave">
            <PigmentsUiBaseButton icon="material-symbols:folder-open-rounded"
                right-icon="material-symbols:keyboard-arrow-down-rounded"
                :right-icon-class="['text-base transition-transform duration-200', activeMenu === 'export' ? 'rotate-180' : '']"
                :active="activeMenu === 'export'" @click.stop="toggleMenu('export')">
                <span>{{ $t('pigments.menu.export') }}</span>
            </PigmentsUiBaseButton>

            <PigmentsUiBaseTransition>
                <div v-if="activeMenu === 'export'"
                    class="absolute right-0 mt-1.5 w-44 origin-top-right rounded-lg border border-app-border bg-app-card p-1.5 shadow-lg z-50">
                    <button type="button" @click="handleExportJson"
                        class="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium rounded-md text-app-text hover:bg-app-bg transition-colors cursor-pointer text-left">
                        <Icon name="material-symbols:sim-card-download-rounded"
                            class="text-lg text-app-text-secondary shrink-0" />
                        <span>{{ $t('pigments.menu.exportJson') }}</span>
                    </button>
                    <button type="button" @click="handleImportJson"
                        class="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium rounded-md text-app-text hover:bg-app-bg transition-colors cursor-pointer text-left">
                        <Icon name="material-symbols:upload-file-rounded"
                            class="text-lg text-app-text-secondary shrink-0" />
                        <span>{{ $t('pigments.menu.importJson') }}</span>
                    </button>
                </div>
            </PigmentsUiBaseTransition>
        </div>

        <div class="relative" @pointerenter="handlePointerEnter($event, 'format')" @pointerleave="handlePointerLeave">
            <PigmentsUiBaseButton icon="material-symbols:palette-rounded"
                right-icon="material-symbols:keyboard-arrow-down-rounded"
                :right-icon-class="['text-base transition-transform duration-200', activeMenu === 'format' ? 'rotate-180' : '']"
                :active="activeMenu === 'format'" @click.stop="toggleMenu('format')">
                <span>{{ colorFormat }}</span>
            </PigmentsUiBaseButton>

            <PigmentsUiBaseTransition>
                <div v-if="activeMenu === 'format'"
                    class="absolute right-0 mt-1.5 w-36 origin-top-right rounded-lg border border-app-border bg-app-card p-1.5 shadow-lg z-50">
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
                            <Icon v-if="colorFormat === fmt" name="material-symbols:check-rounded" class="text-base" />
                        </button>
                    </div>
                </div>
            </PigmentsUiBaseTransition>
        </div>

        <PigmentsUiBaseButton icon="material-symbols:info-rounded" @click="handleOpenInstructions">
            <span>{{ $t('pigments.menu.instructions') }}</span>
        </PigmentsUiBaseButton>

        <PigmentsUiBaseButton
            :icon="isWorkspaceHidden ? 'material-symbols:visibility-rounded' : 'material-symbols:visibility-off-rounded'"
            :active="isWorkspaceHidden" @click="toggleWorkspace">
            <span>{{ $t(isWorkspaceHidden ? 'pigments.menu.showPanel' : 'pigments.menu.hidePanel') }}</span>
        </PigmentsUiBaseButton>

        <div class="w-px h-5 bg-app-border mx-1"></div>
    </div>
</template>