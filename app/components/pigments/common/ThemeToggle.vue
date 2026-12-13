<script setup lang="ts">
const { colorMode, setTheme } = useThemeToggle()

function toggleLightDark() {
    const nextTheme = colorMode.value === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
}
</script>

<template>
    <PigmentsUiBaseButton size="icon" :aria-label="$t('pigments.aria.toggleTheme')" @click="toggleLightDark">
        <Icon name="material-symbols:moon-stars-rounded" class="text-xl shrink-0 inline-block light:hidden" />
        <Icon name="material-symbols:wb-sunny-rounded" class="text-xl shrink-0 hidden light:inline-block" />
    </PigmentsUiBaseButton>
</template>