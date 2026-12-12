<script setup lang="ts">
const { currentColor, colorFormat, setCurrentColor } = usePigments()
const { copyText } = usePigmentsUi()

const manualInput = ref('#662D91')
const isInputFocused = ref(false)
const copied = ref(false)
const supportsEyeDropper = ref(false)

const variations = computed(() => generateVariations(currentColor.value, 5))

const formattedDisplayValue = computed(() => {
    const formats = getFormattedColors(currentColor.value)
    return formats[colorFormat.value] || currentColor.value
})

watch(
    [currentColor, colorFormat],
    () => {
        if (!isInputFocused.value) {
            manualInput.value = formattedDisplayValue.value
        }
    },
    { immediate: true }
)

const commitManualColor = () => {
    isInputFocused.value = false
    setCurrentColor(manualInput.value)
    manualInput.value = formattedDisplayValue.value
}

const handleCopyCurrent = async () => {
    await copyText(formattedDisplayValue.value, currentColor.value)
    copied.value = true
    setTimeout(() => {
        copied.value = false
    }, 1500)
}

const openScreenEyeDropper = async () => {
    const EyeDropperApi = (window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper
    if (!EyeDropperApi) return
    try {
        const result = await new EyeDropperApi().open()
        setCurrentColor(result.sRGBHex)
    } catch {
        // Usuário cancelou a captura com Esc
    }
}

onMounted(() => {
    supportsEyeDropper.value = 'EyeDropper' in window
})
</script>

<template>
    <div class="flex flex-col gap-3">
        <div class="flex gap-2 items-center">
            <div class="w-9 h-9 rounded-md border border-app-border shrink-0 bg-pigments-checkerboard overflow-hidden">
                <div class="w-full h-full" :style="{ backgroundColor: currentColor }" />
            </div>

            <div class="relative flex-1 h-9">
                <button v-if="supportsEyeDropper" type="button" @click="openScreenEyeDropper"
                    :title="$t('pigments.picker.eyedropperTooltip')"
                    class="absolute left-1 top-1/2 -translate-y-1/2 w-7 h-7 rounded-sm flex items-center justify-center text-app-text-secondary hover:text-app-text hover:bg-app-card transition-colors cursor-pointer">
                    <Icon name="material-symbols:colorize-rounded" class="text-base" />
                </button>

                <input v-model="manualInput" type="text" @focus="isInputFocused = true" @blur="commitManualColor"
                    @keydown.enter="commitManualColor"
                    class="w-full h-9 px-9 bg-app-bg border border-app-border text-app-text rounded-md text-xs font-mono font-semibold text-center uppercase focus:outline-none focus:border-pigments-brand transition-colors" />

                <button type="button" @click="handleCopyCurrent" :title="$t('pigments.picker.copyTooltip')"
                    class="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 rounded-sm flex items-center justify-center text-app-text-secondary hover:text-app-text hover:bg-app-card transition-colors cursor-pointer">
                    <Icon :name="copied ? 'material-symbols:check-rounded' : 'material-symbols:content-copy-rounded'"
                        :class="['text-base', copied ? 'text-app-text' : '']" />
                </button>
            </div>
        </div>

        <div class="flex w-full h-9 rounded-md overflow-hidden border border-app-border">
            <button v-for="variantHex in variations" :key="variantHex" type="button"
                @click="setCurrentColor(variantHex)"
                class="flex-1 h-full cursor-pointer transition-all duration-200 hover:flex-[1.5]"
                :style="{ backgroundColor: variantHex }" :aria-label="variantHex" />
        </div>
    </div>
</template>