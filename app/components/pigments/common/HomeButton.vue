<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
    <PigmentsUiBaseButton :to="localePath('/')" size="icon" icon="material-symbols:home-rounded"
        :aria-label="$t('pigments.aria.backHome')" />
</template>