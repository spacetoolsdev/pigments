<script setup lang="ts">
const localePath = useLocalePath()
const { site } = useAppConfig()
const { isInstructionsOpen } = usePigmentsUi()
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
</script>

<template>
    <header class="sticky top-0 z-50 w-full border-b border-app-border bg-app-bg">
        <div class="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-6">
            <div class="flex items-center gap-3">
                <NuxtLink :to="localePath('/pigments')" class="flex items-center gap-2 cursor-pointer select-none"
                    :aria-label="`Pigments - ${site.name}`">
                    <img src="/pigments/logo-dark.svg" :alt="`Pigments - ${site.name}`"
                        class="h-6 sm:h-7 w-auto inline-block light:hidden" />
                    <img src="/pigments/logo-light.svg" :alt="`Pigments - ${site.name}`"
                        class="h-6 sm:h-7 w-auto hidden light:inline-block" />
                </NuxtLink>
            </div>

            <div class="flex items-center gap-2">
                <PigmentsHeaderDesktopMenu @export-json="handleExportJson" @import-json="triggerJsonImport"
                    @open-instructions="openInstructions" />

                <PigmentsCommonLanguageToggle />
                <PigmentsCommonThemeToggle />
                <PigmentsCommonHomeButton />
                <PigmentsCommonGithubButton />

                <button type="button" @click="isMobileDrawerOpen = !isMobileDrawerOpen"
                    class="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-md border border-app-border bg-app-bg hover:bg-app-card text-app-text transition-colors cursor-pointer"
                    aria-label="Abrir menu da ferramenta">
                    <Icon
                        :name="isMobileDrawerOpen ? 'material-symbols-light:close-rounded' : 'material-symbols-light:menu-rounded'"
                        class="text-xl" />
                </button>
            </div>
        </div>

        <PigmentsHeaderMobileDrawer v-if="isMobileDrawerOpen" @export-json="handleExportJson"
            @import-json="triggerJsonImport" @open-instructions="openInstructions" />

        <input ref="jsonInputRef" type="file" accept=".json" class="hidden" @change="onJsonFileChange" />
    </header>
</template>