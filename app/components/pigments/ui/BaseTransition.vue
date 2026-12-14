<script setup lang="ts">
type TransitionVariant = 'dropdown' | 'fade' | 'toast' | 'drawer'

withDefaults(defineProps<{
    variant?: TransitionVariant
    group?: boolean
    tag?: string
    mode?: 'in-out' | 'out-in' | 'default'
    appear?: boolean
}>(), {
    variant: 'dropdown',
    group: false,
    appear: false
})

const PRESETS: Record<TransitionVariant, Record<string, string>> = {
    dropdown: {
        enterActiveClass: 'transition duration-150 ease-out',
        enterFromClass: 'opacity-0 scale-95',
        enterToClass: 'opacity-100 scale-100',
        leaveActiveClass: 'transition duration-100 ease-in',
        leaveFromClass: 'opacity-100 scale-100',
        leaveToClass: 'opacity-0 scale-95'
    },
    fade: {
        enterActiveClass: 'transition duration-200 ease-out',
        enterFromClass: 'opacity-0',
        enterToClass: 'opacity-100',
        leaveActiveClass: 'transition duration-150 ease-in',
        leaveFromClass: 'opacity-100',
        leaveToClass: 'opacity-0'
    },
    toast: {
        enterActiveClass: 'transition duration-200 ease-out',
        enterFromClass: 'opacity-0 translate-y-2',
        enterToClass: 'opacity-100 translate-y-0',
        leaveActiveClass: 'transition duration-150 ease-in',
        leaveFromClass: 'opacity-100 translate-y-0',
        leaveToClass: 'opacity-0 translate-y-2'
    },
    drawer: {
        enterActiveClass: 'transition duration-200 ease-out',
        enterFromClass: 'opacity-0 -translate-y-2',
        enterToClass: 'opacity-100 translate-y-0',
        leaveActiveClass: 'transition duration-150 ease-in',
        leaveFromClass: 'opacity-100 translate-y-0',
        leaveToClass: 'opacity-0 -translate-y-2'
    }
}
</script>

<template>
    <TransitionGroup v-if="group" v-bind="PRESETS[variant]" :tag="tag" :appear="appear"
        move-class="transition-all duration-200 ease-out">
        <slot />
    </TransitionGroup>

    <Transition v-else v-bind="PRESETS[variant]" :mode="mode" :appear="appear">
        <slot />
    </Transition>
</template>