<script setup lang="ts">
const {
    currentColor,
    setCurrentColor,
    invertCurrentColor,
    addColorToActiveGroup
} = usePigments()

const isDraggingSv = ref(false)
const hsva = ref({ h: 276, s: 0.69, v: 0.57, a: 1 })

const solidCurrentHex = computed(() => hsvaToHex({ h: hsva.value.h, s: hsva.value.s, v: hsva.value.v, a: 1 }))

watch(
    currentColor,
    (hex) => {
        if (isDraggingSv.value) return
        const rgba = parseColorToRgba(hex)
        if (!rgba) return

        const parsedHsv = rgbaToHsva(rgba)
        // Preserva a matiz atual quando saturação ou brilho chegam a zero
        if (parsedHsv.s > 0.001 && parsedHsv.v > 0.001) {
            hsva.value.h = parsedHsv.h
        }
        hsva.value.s = parsedHsv.s
        hsva.value.v = parsedHsv.v
        hsva.value.a = parsedHsv.a
    },
    { immediate: true }
)

const commitHsva = () => {
    setCurrentColor(hsvaToHex(hsva.value))
}

const onUpdateSv = ({ s, v }: { s: number; v: number }) => {
    hsva.value.s = s
    hsva.value.v = v
    commitHsva()
}

const onUpdateHue = (h: number) => {
    hsva.value.h = h
    commitHsva()
}

const onUpdateAlpha = (a: number) => {
    hsva.value.a = a
    commitHsva()
}
</script>

<template>
    <div class="bg-app-card border border-app-border rounded-xl p-5 flex flex-col gap-4 select-none">
        <PigmentsPickerSvArea :h="hsva.h" :s="hsva.s" :v="hsva.v" @update="onUpdateSv" @drag-start="isDraggingSv = true"
            @drag-end="isDraggingSv = false" />

        <PigmentsPickerSliders :h="hsva.h" :a="hsva.a" :solid-current-hex="solidCurrentHex" @update:h="onUpdateHue"
            @update:a="onUpdateAlpha" />

        <PigmentsPickerColorInput />

        <div class="flex w-full gap-2 pt-1">
            <PigmentsUiBaseButton class="flex-1" icon="material-symbols:add-rounded" @click="addColorToActiveGroup()">
                <span>{{ $t('pigments.picker.addColor') }}</span>
            </PigmentsUiBaseButton>

            <PigmentsUiBaseButton class="flex-1" icon="material-symbols:invert-colors-rounded"
                @click="invertCurrentColor">
                <span>{{ $t('pigments.picker.invertColor') }}</span>
            </PigmentsUiBaseButton>
        </div>
    </div>
</template>