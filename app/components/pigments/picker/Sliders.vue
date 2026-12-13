<script setup lang="ts">
const props = defineProps<{
    h: number
    a: number
    solidCurrentHex: string
}>()

const emit = defineEmits<{
    'update:h': [value: number]
    'update:a': [value: number]
}>()

const { currentColor, setCurrentColor } = usePigments()

const isDraggingDensity = ref(false)
const densityPercent = ref(100)
const densityInput = ref('100%')
const baseDensityColor = ref('#662D91')

const resetDensity = () => {
    densityPercent.value = 100
    densityInput.value = '100%'
}

watch(currentColor, () => {
    if (!isDraggingDensity.value) {
        resetDensity()
    }
})

const applyDensityValue = (val: number, baseHex: string) => {
    const clamped = Math.max(0, Math.min(200, val))
    densityPercent.value = clamped
    densityInput.value = `${clamped}%`

    const rgba = parseColorToRgba(baseHex)
    const solidBase = rgba ? hsvaToHex({ ...rgbaToHsva(rgba), a: 1 }) : baseHex

    const nextHex = clamped <= 100
        ? mixColors('#FFFFFF', solidBase, clamped / 100, props.a)
        : mixColors(solidBase, '#000000', (clamped - 100) / 100, props.a)

    setCurrentColor(nextHex)
}

const onDensityStart = () => {
    isDraggingDensity.value = true
    baseDensityColor.value = currentColor.value
}

const onDensitySliderInput = (event: Event) => {
    const val = Number((event.target as HTMLInputElement).value)
    applyDensityValue(val, baseDensityColor.value)
}

const commitManualDensity = () => {
    const parsed = parseInt(densityInput.value.replace('%', ''), 10)
    if (isNaN(parsed) || parsed === 100) {
        resetDensity()
        return
    }
    applyDensityValue(parsed, currentColor.value)
    resetDensity()
}

const onWindowMouseUp = () => {
    if (!isDraggingDensity.value) return
    isDraggingDensity.value = false
    resetDensity()
}

onMounted(() => window.addEventListener('mouseup', onWindowMouseUp))
onUnmounted(() => window.removeEventListener('mouseup', onWindowMouseUp))
</script>

<template>
    <div class="flex flex-col gap-3">
        <div class="relative w-full h-4">
            <input type="range" min="0" max="360" :value="h"
                @input="emit('update:h', Number(($event.target as HTMLInputElement).value))"
                :aria-label="$t('pigments.aria.hueSlider')"
                class="absolute w-full h-full opacity-0 cursor-pointer z-20 m-0" />
            <div class="w-full h-full rounded-full border border-app-border pointer-events-none"
                style="background: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);" />
            <div class="w-4 h-4 bg-white border border-zinc-400 rounded-full absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none shadow-sm"
                :style="{ left: `${(h / 360) * 100}%` }" />
        </div>

        <div class="relative w-full h-4">
            <input type="range" min="0" max="1" step="0.01" :value="a"
                @input="emit('update:a', Number(($event.target as HTMLInputElement).value))"
                :aria-label="$t('pigments.aria.opacitySlider')"
                class="absolute w-full h-full opacity-0 cursor-pointer z-20 m-0" />
            <div
                class="w-full h-full rounded-full border border-app-border pointer-events-none bg-pigments-checkerboard overflow-hidden">
                <div class="w-full h-full"
                    :style="{ background: `linear-gradient(to right, transparent, ${solidCurrentHex})` }" />
            </div>
            <div class="w-4 h-4 bg-white border border-zinc-400 rounded-full absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none shadow-sm"
                :style="{ left: `${a * 100}%` }" />
        </div>

        <div class="flex items-center gap-2.5 mt-0.5">
            <Icon name="material-symbols:contrast-rounded" class="text-base text-app-text-secondary shrink-0"
                :title="$t('pigments.picker.densityTooltip')" />
            <div class="relative flex-1 h-4">
                <input type="range" min="0" max="200" :value="densityPercent" @mousedown="onDensityStart"
                    @input="onDensitySliderInput" :aria-label="$t('pigments.aria.densitySlider')"
                    class="absolute w-full h-full opacity-0 cursor-pointer z-20 m-0" />
                <div class="w-full h-full rounded-full border border-app-border pointer-events-none"
                    :style="{ background: `linear-gradient(to right, #ffffff 0%, ${solidCurrentHex} 50%, #000000 100%)` }" />
                <div class="w-4 h-4 bg-white border border-zinc-400 rounded-full absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none shadow-sm"
                    :style="{ left: `${(densityPercent / 200) * 100}%` }" />
            </div>
            <input v-model="densityInput" type="text" @focus="($event.target as HTMLInputElement).select()"
                @blur="commitManualDensity" @keydown.enter="($event.target as HTMLInputElement).blur()"
                class="w-10 text-right text-[11px] font-mono font-semibold text-app-text-secondary bg-transparent focus:text-pigments-brand focus:outline-none" />
        </div>
    </div>
</template>