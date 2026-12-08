<script lang="ts">
const TAG_ICONS = [
    'material-symbols-light:star-outline-rounded',
    'material-symbols-light:favorite-outline-rounded',
    'material-symbols-light:thumb-up-outline-rounded',
    'material-symbols-light:check-circle-outline-rounded',
    'material-symbols-light:notifications-outline-rounded',
    'material-symbols-light:redeem-outline-rounded',
    'material-symbols-light:diamond-outline-rounded',
    'material-symbols-light:palette-outline-rounded',
    'material-symbols-light:flag-outline-rounded',
    'material-symbols-light:bookmark-outline-rounded',
    'material-symbols-light:sunny-outline-rounded',
    'material-symbols-light:moon-stars-outline-rounded'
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
            <button type="button" @click="emit('saveNote', '')"
                class="flex-1 bg-app-bg text-app-text-secondary hover:text-red-400 text-xs py-1.5 rounded border border-app-border transition-colors cursor-pointer">
                {{ $t('pigments.card.clear') }}
            </button>
            <button type="button" @click="emit('saveNote', draftNote)"
                class="flex-1 bg-pigments-brand hover:bg-pigments-brand-hover text-white text-xs font-semibold py-1.5 rounded transition-colors cursor-pointer">
                {{ $t('pigments.card.save') }}
            </button>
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
        <button type="button" @click="emit('selectIcon', '')"
            class="w-full bg-app-bg text-app-text-secondary hover:text-red-400 text-xs py-1.5 rounded border border-app-border transition-colors cursor-pointer">
            {{ $t('pigments.card.removeIcon') }}
        </button>
    </div>
</template>