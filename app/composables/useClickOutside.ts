export const useClickOutside = (target: Ref<HTMLElement | null>, onOutside: () => void) => {
    const handler = (event: PointerEvent) => {
        if (target.value && !target.value.contains(event.target as Node)) {
            onOutside()
        }
    }

    onMounted(() => document.addEventListener('pointerdown', handler))
    onUnmounted(() => document.removeEventListener('pointerdown', handler))
}