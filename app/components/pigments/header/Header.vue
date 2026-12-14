<script setup lang="ts">
const localePath = useLocalePath()
const { site } = useAppConfig()
const { isInstructionsOpen, toggleWorkspace } = usePigmentsUi()
const { exportJson, importJsonFile } = usePigmentsFiles()

const isMobileDrawerOpen = ref(false)
const jsonInputRef = ref<HTMLInputElement | null>(null)

const handleExportJson = () => {
    exportJson()
    isMobileDrawerOpen.value = false
}

const triggerJsonImport = () => {
    jsonInputRef.value?.click()
    isMobileDrawerOpen.value = false
}

const onJsonFileChange = (event: Event) => {
    const target = event.target as HTMLInputElement
    const file = target.files?.[0]
    if (file) {
        importJsonFile(file)
        target.value = ''
    }
}

const openInstructions = () => {
    isInstructionsOpen.value = true
    isMobileDrawerOpen.value = false
}

const handleToggleWorkspace = () => {
    toggleWorkspace()
    isMobileDrawerOpen.value = false
}
</script>

<template>
    <header class="sticky top-0 z-50 w-full border-b border-app-border bg-app-bg">
        <div class="relative z-10 bg-app-bg mx-auto flex h-14 max-w-[1600px] items-center justify-between px-4">
            <div class="flex items-center gap-3">
                <NuxtLink :to="localePath('/pigments')" class="flex items-center gap-2 mt-1 cursor-pointer select-none"
                    :aria-label="`Pigments - ${site.name}`">
                    <img src="/pigments/logo-dark.svg" :alt="`Pigments - ${site.name}`"
                        class="h-6 sm:h-6 w-auto inline-block light:hidden" />
                    <img src="/pigments/logo-light.svg" :alt="`Pigments - ${site.name}`"
                        class="h-6 sm:h-6 w-auto hidden light:inline-block" />
                </NuxtLink>
            </div>

            <div class="flex items-center gap-2">
                <PigmentsHeaderDesktopMenu @export-json="handleExportJson" @import-json="triggerJsonImport"
                    @open-instructions="openInstructions" />

                <div class="hidden lg:flex items-center gap-2">
                    <PigmentsCommonLanguageToggle />
                    <PigmentsCommonThemeToggle />
                    <PigmentsCommonHomeButton />
                    <PigmentsCommonGithubButton />
                </div>

                <PigmentsUiBaseButton size="icon" class="lg:hidden"
                    :icon="isMobileDrawerOpen ? 'material-symbols:close-rounded' : 'material-symbols:menu-rounded'"
                    :aria-label="$t('pigments.aria.openMenu')" @click="isMobileDrawerOpen = !isMobileDrawerOpen" />
            </div>
        </div>

        <PigmentsUiBaseTransition variant="drawer">
            <PigmentsHeaderMobileDrawer v-if="isMobileDrawerOpen" @export-json="handleExportJson"
                @import-json="triggerJsonImport" @open-instructions="openInstructions"
                @toggle-workspace="handleToggleWorkspace" />
        </PigmentsUiBaseTransition>

        <input ref="jsonInputRef" type="file" accept=".json" class="hidden" @change="onJsonFileChange" />
    </header>
</template>