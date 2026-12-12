<script lang="ts">
const TAG_ICONS = [
    'material-symbols:star-rounded',
    'material-symbols:favorite-rounded',
    'material-symbols:thumb-up-rounded',
    'material-symbols:check-circle-rounded',
    'material-symbols:notifications-rounded',
    'material-symbols:redeem-rounded',
    'material-symbols:diamond-rounded',
    'material-symbols:palette-rounded',
    'material-symbols:flag-rounded',
    'material-symbols:bookmark-rounded',
    'material-symbols:sunny-rounded',
    'material-symbols:moon-stars-rounded'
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
    <div v-if="activePopover === 'note'" @click.stop
        class="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-40 w-56 rounded-lg border border-pigments-brand bg-app-card p-3 shadow-xl flex flex-col gap-2">
        <input v-model="draftNote" type="text" @keydown.enter.prevent="emit('saveNote', draftNote)"
            :placeholder="$t('pigments.card.notePlaceholder')"
            class="w-full bg-app-bg border border-app-border text-app-text text-xs p-2 rounded focus:outline-none focus:border-pigments-brand" />
        <div class="flex gap-2">
            <PigmentsUiBaseButton size="sm" class="flex-1" @click="emit('saveNote', '')">
                {{ $t('pigments.card.clear') }}
            </PigmentsUiBaseButton>
            <PigmentsUiBaseButton size="sm" class="flex-1" @click="emit('saveNote', draftNote)">
                {{ $t('pigments.card.save') }}
            </PigmentsUiBaseButton>
        </div>
    </div>

    <div v-if="activePopover === 'tag'" @click.stop
        class="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-40 w-56 rounded-lg border border-pigments-brand bg-app-card p-3 shadow-xl flex flex-col gap-2">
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
    </div>
</template>