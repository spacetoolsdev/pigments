<script setup lang="ts">
const props = defineProps<{
    h: number
    s: number
    v: number
}>()

const emit = defineEmits<{
    update: [payload: { s: number; v: number }]
    dragStart: []
    dragEnd: []
}>()

const svAreaRef = ref<HTMLElement | null>(null)
const isDragging = ref(false)

const solidHueHex = computed(() => hsvaToHex({ h: props.h, s: 1, v: 1, a: 1 }))

const updateFromClient = (clientX: number, clientY: number) => {
    const el = svAreaRef.value
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const y = Math.max(0, Math.min(clientY - rect.top, rect.height))

    emit('update', {
        s: x / rect.width,
        v: 1 - y / rect.height
    })
}

const onMouseDown = (event: MouseEvent) => {
    isDragging.value = true
    emit('dragStart')
    updateFromClient(event.clientX, event.clientY)
}

const onWindowMouseMove = (event: MouseEvent) => {
    if (isDragging.value) {
        updateFromClient(event.clientX, event.clientY)
    }
}

const onWindowMouseUp = () => {
    if (!isDragging.value) return
    isDragging.value = false
    emit('dragEnd')
}

onMounted(() => {
    window.addEventListener('mousemove', onWindowMouseMove)
    window.addEventListener('mouseup', onWindowMouseUp)
})

onUnmounted(() => {
    window.removeEventListener('mousemove', onWindowMouseMove)
    window.removeEventListener('mouseup', onWindowMouseUp)
})
</script>

<template>
    <div ref="svAreaRef" @mousedown="onMouseDown" class="w-full h-44 relative rounded-lg cursor-crosshair">
        <div class="absolute inset-0 rounded-lg border border-app-border pointer-events-none"
            :style="{ background: `linear-gradient(to top, #000 0%, transparent 100%), linear-gradient(to right, #fff 0%, transparent 100%), ${solidHueHex}` }" />
        <div class="w-4 h-4 border-2 border-white rounded-full absolute -translate-x-1/2 -translate-y-1/2 shadow-md pointer-events-none"
            :style="{ left: `${s * 100}%`, top: `${(1 - v) * 100}%` }" />
    </div>
</template>