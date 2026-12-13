<script setup lang="ts">
defineOptions({
    inheritAttrs: false
})

withDefaults(defineProps<{
    size?: 'md' | 'sm'
    type?: string
    wrapperClass?: string
}>(), {
    size: 'md',
    type: 'text'
})

const model = defineModel<string>({ default: '' })
const inputRef = ref<HTMLInputElement | null>(null)

const sizeClasses: Record<'md' | 'sm', string> = {
    md: 'h-9 px-3 text-xs',
    sm: 'h-8 px-2.5 text-xs'
}

defineExpose({ inputRef })
</script>

<template>
    <div :class="['relative w-full', wrapperClass]">
        <div v-if="$slots.left" class="absolute left-1 top-1/2 -translate-y-1/2 flex items-center">
            <slot name="left" />
        </div>

        <input ref="inputRef" v-model="model" :type="type" v-bind="$attrs" :class="[
            'w-full rounded-md border border-app-border bg-app-bg text-app-text placeholder:text-app-text-secondary/60 transition-colors focus:outline-none focus:border-pigments-brand disabled:opacity-50 disabled:pointer-events-none',
            sizeClasses[size],
            $slots.left ? 'pl-9' : '',
            $slots.right ? 'pr-9' : ''
        ]" />

        <div v-if="$slots.right" class="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
            <slot name="right" />
        </div>
    </div>
</template>