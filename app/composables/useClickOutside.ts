export const useClickOutside = (target: Ref<HTMLElement | null>, onOutside: () => void) => {
    const handler = (event: MouseEvent) => {
        if (target.value && !target.value.contains(event.target as Node)) {
            onOutside()
        }
    }

    onMounted(() => document.addEventListener('click', handler))
    onUnmounted(() => document.removeEventListener('click', handler))
}