<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
    <PigmentsUiBaseButton :to="localePath('/')" size="icon" icon="my-icon:spacetools-icon-sharp"
        :aria-label="$t('pigments.aria.backHome')" />
</template>