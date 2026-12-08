<script lang="ts">
const instructionSections = [
    { title: 'pigments.instructions.s1Title', items: ['pigments.instructions.s1Li1', 'pigments.instructions.s1Li2'] },
    { title: 'pigments.instructions.s2Title', items: ['pigments.instructions.s2Li1', 'pigments.instructions.s2Li2'] },
    { title: 'pigments.instructions.s3Title', items: ['pigments.instructions.s3Li1', 'pigments.instructions.s3Li2'] },
    { title: 'pigments.instructions.s4Title', items: ['pigments.instructions.s4Li1', 'pigments.instructions.s4Li2'] },
    { title: 'pigments.instructions.s5Title', items: ['pigments.instructions.s5Li1'] }
] as const
</script>

<script setup lang="ts">
const { isInstructionsOpen } = usePigmentsUi()

const closeModal = () => {
    isInstructionsOpen.value = false
}
</script>

<template>
    <PigmentsUiBaseModal :open="isInstructionsOpen" panel-class="max-w-xl p-6 sm:p-8" @close="closeModal">
        <button type="button" @click="closeModal"
            class="absolute top-4 right-4 h-8 w-8 rounded-lg flex items-center justify-center text-app-text-secondary hover:text-app-text hover:bg-app-bg transition-colors cursor-pointer"
            aria-label="Fechar instruções">
            <Icon name="material-symbols-light:close-rounded" class="text-xl" />
        </button>

        <h2 class="text-xl sm:text-2xl font-bold tracking-tight mb-5">
            {{ $t('pigments.instructions.title') }}
        </h2>

        <div class="max-h-[65vh] overflow-y-auto pr-2 space-y-5 text-sm">
            <section v-for="section in instructionSections" :key="section.title">
                <h3 class="font-bold text-pigments-brand text-base pb-1.5 mb-2.5 border-b border-app-border">
                    {{ $t(section.title) }}
                </h3>
                <ul class="list-disc pl-5 space-y-1.5 text-app-text-secondary">
                    <li v-for="item in section.items" :key="item">{{ $t(item) }}</li>
                </ul>
            </section>
        </div>
    </PigmentsUiBaseModal>
</template>