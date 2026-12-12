<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
    <PigmentsUiBaseButton :to="localePath('/')" size="icon" icon="material-symbols:home-rounded"
        aria-label="Voltar para a Space Tools" />
</template>