<script lang="ts">
const TAG_ICONS = [
    'tabler:star',
    'tabler:heart',
    'tabler:thumb-up',
    'tabler:circle-check',
    'tabler:bell',
    'tabler:clover',
    'tabler:diamond',
    'tabler:palette',
    'tabler:flag',
    'tabler:bookmark',
    'tabler:award',
    'tabler:brush'
] as const
</script>

<script setup lang="ts">
const props = defineProps<{
    activePopover: 'note' | 'tag' | null
    note: string
    icon: string
}>()

const emit = defineEmits<{
    saveNote: [value: string]
    selectIcon: [icon: string]
}>()

const draftNote = ref('')

watch(
    () => props.activePopover,
    (popover) => {
        if (popover === 'note') {
            draftNote.value = props.note
        }
    }
)
</script>

<template>
    <PigmentsUiBasePopover :open="activePopover === 'note'">
        <PigmentsUiBaseInput v-model="draftNote" size="sm" :placeholder="$t('pigments.card.notePlaceholder')"
            @keydown.enter.prevent="emit('saveNote', draftNote)" />
        <div class="flex gap-2">
            <PigmentsUiBaseButton size="sm" class="flex-1" @click="emit('saveNote', '')">
                {{ $t('pigments.card.clear') }}
            </PigmentsUiBaseButton>
            <PigmentsUiBaseButton size="sm" class="flex-1" @click="emit('saveNote', draftNote)">
                {{ $t('pigments.card.save') }}
            </PigmentsUiBaseButton>
        </div>
    </PigmentsUiBasePopover>

    <PigmentsUiBasePopover :open="activePopover === 'tag'">
        <div class="grid grid-cols-4 gap-1.5">
            <button v-for="iconName in TAG_ICONS" :key="iconName" type="button" @click="emit('selectIcon', iconName)"
                :class="[
                    'p-1.5 rounded bg-app-bg border flex items-center justify-center transition-colors cursor-pointer',
                    icon === iconName
                        ? 'border-pigments-brand text-pigments-brand'
                        : 'border-app-border text-app-text-secondary hover:border-pigments-brand hover:text-app-text'
                ]">
                <Icon :name="iconName" class="text-lg" />
            </button>
        </div>
        <PigmentsUiBaseButton size="sm" block @click="emit('selectIcon', '')">
            {{ $t('pigments.card.removeIcon') }}
        </PigmentsUiBaseButton>
    </PigmentsUiBasePopover>
</template>