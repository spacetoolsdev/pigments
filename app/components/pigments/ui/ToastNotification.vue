<script setup lang="ts">
const { toasts } = usePigmentsUi()
</script>

<template>
    <Teleport to="body">
        <div class="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none">
            <TransitionGroup enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0 translate-y-2" enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-2">
                <div v-for="toast in toasts" :key="toast.id"
                    class="pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl bg-app-text text-app-bg text-xs font-bold shadow-xl">
                    <span v-if="toast.swatchColor" class="w-4 h-4 rounded-full border border-black/20 shrink-0"
                        :style="{ backgroundColor: toast.swatchColor }" />
                    <span v-else-if="toast.isError"
                        class="w-5 h-5 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center shrink-0">
                        <Icon name="material-symbols-light:warning-outline-rounded" class="text-sm" />
                    </span>
                    <span v-else
                        class="w-5 h-5 rounded-full bg-pigments-brand/20 text-pigments-brand flex items-center justify-center shrink-0">
                        <Icon name="material-symbols-light:check-rounded" class="text-sm" />
                    </span>
                    <span>{{ toast.message }}</span>
                </div>
            </TransitionGroup>
        </div>
    </Teleport>
</template>