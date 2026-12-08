<script setup lang="ts">
const props = withDefaults(defineProps<{
    open: boolean
    panelClass?: string
}>(), {
    panelClass: 'max-w-md p-5'
})

const emit = defineEmits<{
    close: []
}>()

const onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && props.open) {
        emit('close')
    }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
    <Teleport to="body">
        <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0"
            enter-to-class="opacity-100" leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100" leave-to-class="opacity-0">
            <div v-if="open" @click.self="emit('close')"
                class="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
                <div
                    :class="['relative w-full rounded-xl border border-app-border bg-app-card text-app-text shadow-2xl', panelClass]">
                    <slot />
                </div>
            </div>
        </Transition>
    </Teleport>
</template>