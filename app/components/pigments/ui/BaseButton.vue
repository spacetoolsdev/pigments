<script setup lang="ts">
import { NuxtLink } from '#components'

const props = withDefaults(defineProps<{
    size?: 'md' | 'sm' | 'icon' | 'icon-sm'
    icon?: string
    iconClass?: string
    rightIcon?: string
    rightIconClass?: string | Record<string, boolean> | Array<string | Record<string, boolean>>
    active?: boolean
    block?: boolean
    disabled?: boolean
    as?: 'button' | 'label'
    type?: 'button' | 'submit' | 'reset'
    to?: string | Record<string, unknown>
    href?: string
}>(), {
    size: 'md',
    active: false,
    block: false,
    disabled: false,
    as: 'button',
    type: 'button'
})

const componentTag = computed(() => {
    if (props.to) return NuxtLink
    if (props.href) return 'a'
    return props.as
})

const sizeClasses: Record<NonNullable<typeof props.size>, string> = {
    md: 'h-9 px-3 gap-1.5 text-xs',
    sm: 'h-7 px-2.5 gap-1 text-[11px]',
    icon: 'h-9 w-9 p-0',
    'icon-sm': 'h-8 w-8 p-0'
}

const defaultIconSizes: Record<NonNullable<typeof props.size>, string> = {
    md: 'text-lg',
    sm: 'text-sm',
    icon: 'text-xl',
    'icon-sm': 'text-lg'
}
</script>

<template>
    <component :is="componentTag" :to="to" :href="href" :type="componentTag === 'button' ? type : undefined"
        :disabled="componentTag === 'button' ? disabled : undefined"
        :aria-disabled="componentTag !== 'button' && disabled ? 'true' : undefined" :class="[
            'inline-flex items-center justify-center rounded-md border font-semibold transition-colors cursor-pointer select-none',
            sizeClasses[size],
            active
                ? 'border-pigments-brand text-pigments-brand bg-app-card'
                : 'border-app-border bg-app-bg hover:bg-app-card text-app-text',
            block ? 'w-full' : '',
            disabled ? 'opacity-50 pointer-events-none' : ''
        ]">
        <Icon v-if="icon" :name="icon" :class="['shrink-0', defaultIconSizes[size], iconClass]" />
        <slot />
        <Icon v-if="rightIcon" :name="rightIcon" :class="['shrink-0', rightIconClass]" />
    </component>
</template>