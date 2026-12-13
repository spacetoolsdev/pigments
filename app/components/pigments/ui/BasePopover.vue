<script setup lang="ts">
const props = withDefaults(defineProps<{
    open: boolean
    align?: 'center' | 'left' | 'right'
    widthClass?: string
}>(), {
    align: 'center',
    widthClass: 'w-56'
})

const popoverRef = ref<HTMLElement | null>(null)
const openAbove = ref(false)
const resolvedAlign = ref<'center' | 'left' | 'right'>(props.align)

const positionClasses = computed(() => [
    openAbove.value ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
    resolvedAlign.value === 'left'
        ? 'left-0'
        : resolvedAlign.value === 'right'
            ? 'right-0'
            : 'left-1/2 -translate-x-1/2'
])

const updatePosition = () => {
    const popoverEl = popoverRef.value
    const anchorEl = popoverEl?.parentElement
    if (!popoverEl || !anchorEl) return

    const anchorRect = anchorEl.getBoundingClientRect()
    const popoverRect = popoverEl.getBoundingClientRect()
    const margin = 12

    const spaceBelow = window.innerHeight - anchorRect.bottom
    const spaceAbove = anchorRect.top

    // Inverte para cima quando não há espaço suficiente abaixo do elemento âncora
    openAbove.value = spaceBelow < popoverRect.height + margin && spaceAbove > spaceBelow

    if (props.align === 'center') {
        const center = anchorRect.left + anchorRect.width / 2
        const half = popoverRect.width / 2

        if (center - half < margin) {
            resolvedAlign.value = 'left'
        } else if (center + half > window.innerWidth - margin) {
            resolvedAlign.value = 'right'
        } else {
            resolvedAlign.value = 'center'
        }
        return
    }

    if (props.align === 'left') {
        resolvedAlign.value = anchorRect.left + popoverRect.width > window.innerWidth - margin ? 'right' : 'left'
        return
    }

    resolvedAlign.value = anchorRect.right - popoverRect.width < margin ? 'left' : 'right'
}

watch(
    () => props.open,
    async (isOpen) => {
        if (!import.meta.client) return

        if (isOpen) {
            openAbove.value = false
            resolvedAlign.value = props.align
            await nextTick()
            updatePosition()
            window.addEventListener('scroll', updatePosition, { capture: true, passive: true })
            window.addEventListener('resize', updatePosition, { passive: true })
        } else {
            window.removeEventListener('scroll', updatePosition, true)
            window.removeEventListener('resize', updatePosition)
        }
    }
)

onUnmounted(() => {
    if (!import.meta.client) return
    window.removeEventListener('scroll', updatePosition, true)
    window.removeEventListener('resize', updatePosition)
})
</script>

<template>
    <div v-if="open" ref="popoverRef" @click.stop :class="[
        'absolute z-40 rounded-lg border border-pigments-brand bg-app-card p-3 shadow-xl flex flex-col gap-2',
        widthClass,
        positionClasses
    ]">
        <slot />
    </div>
</template>