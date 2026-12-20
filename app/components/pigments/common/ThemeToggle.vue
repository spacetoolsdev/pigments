<script setup lang="ts">
const { colorMode, setTheme } = useThemeToggle()

function toggleLightDark() {
    const nextTheme = colorMode.value === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
}
</script>

<template>
    <PigmentsUiBaseButton size="icon" :aria-label="$t('pigments.aria.toggleTheme')" @click="toggleLightDark">
        <Icon name="tabler:moon-stars" class="text-xl shrink-0 inline-block light:hidden" />
        <Icon name="tabler:sun-high" class="text-xl shrink-0 hidden light:inline-block" />
    </PigmentsUiBaseButton>
</template>