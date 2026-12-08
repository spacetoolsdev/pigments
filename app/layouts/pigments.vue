<script setup lang="ts">
useHead({
    titleTemplate: null,
    link: [
        { key: 'favicon-ico', rel: 'icon', type: 'image/x-icon', href: '/pigments/favicon.ico' },
        { key: 'favicon-svg', rel: 'icon', type: 'image/svg+xml', href: '/pigments/favicon.svg' },
        { key: 'apple-touch-icon', rel: 'apple-touch-icon', href: '/pigments/apple-touch-icon.png' }
    ]
})
</script>

<template>
    <div
        class="min-h-screen flex flex-col bg-app-bg text-app-text antialiased selection:bg-pigments-brand/20 selection:text-pigments-brand">
        <PigmentsHeader />
        <div class="flex-1 w-full">
            <slot />
        </div>
        <PigmentsFooter />
    </div>
</template>