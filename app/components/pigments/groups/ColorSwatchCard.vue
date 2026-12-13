<script setup lang="ts">
const props = defineProps<{
    color: PigmentColor
    groupId: string
    index: number
}>()

const emit = defineEmits<{
    dragStartCard: [payload: { groupId: string; index: number }]
    dropOnCard: [payload: { groupId: string; index: number }]
}>()

const { colorFormat, removeColorFromGroup, updateColorField } = usePigments()
const { copyText } = usePigmentsUi()

const localFormatIndex = ref(0)
const copied = ref(false)
const activePopover = ref<'note' | 'tag' | null>(null)
const cardRef = ref<HTMLElement | null>(null)

watch(
    colorFormat,
    (newFmt) => {
        const idx = COLOR_FORMATS.indexOf(newFmt)
        localFormatIndex.value = idx >= 0 ? idx : 0
    },
    { immediate: true }
)

const formats = computed(() => getFormattedColors(props.color.hex))
const currentFormatKey = computed(() => COLOR_FORMATS[localFormatIndex.value] ?? 'HEX')
const displayFormatLabel = computed(() => (currentFormatKey.value === 'HEX' ? 'HEXA' : currentFormatKey.value))
const displayFormatValue = computed(() => formats.value[currentFormatKey.value])
const contrastColor = computed(() => getContrastText(props.color.hex))

const cycleFormat = () => {
    localFormatIndex.value = (localFormatIndex.value + 1) % COLOR_FORMATS.length
}

const handleCopySwatch = async () => {
    await copyText(displayFormatValue.value, props.color.hex)
    copied.value = true
    setTimeout(() => {
        copied.value = false
    }, 1500)
}

const togglePopover = (type: 'note' | 'tag') => {
    activePopover.value = activePopover.value === type ? null : type
}

const onSaveNote = (value: string) => {
    updateColorField(props.groupId, props.color.hex, 'note', value)
    activePopover.value = null
}

const onSelectIcon = (iconName: string) => {
    updateColorField(props.groupId, props.color.hex, 'icon', iconName)
    activePopover.value = null
}

useClickOutside(cardRef, () => {
    activePopover.value = null
})
</script>

<template>
    <div ref="cardRef" draggable="true" @dragstart.stop="emit('dragStartCard', { groupId, index })" @dragover.prevent
        @drop.stop="emit('dropOnCard', { groupId, index })" :class="[
            'w-full sm:w-44 rounded-lg flex flex-col relative group/card border border-app-border bg-app-card transition-transform hover:-translate-y-0.5',
            activePopover ? 'z-30' : ''
        ]">
        <div @click="handleCopySwatch"
            class="h-20 w-full relative cursor-pointer rounded-t-lg overflow-hidden bg-pigments-checkerboard">
            <div class="w-full h-full flex items-center justify-center"
                :style="{ backgroundColor: color.hex, color: contrastColor }">
                <Icon :name="copied ? 'material-symbols:check-rounded' : 'material-symbols:content-copy-rounded'"
                    :class="[
                        'text-2xl transition-opacity duration-200',
                        copied ? 'opacity-100 scale-110' : 'opacity-0 group-hover/card:opacity-100'
                    ]" />
            </div>
        </div>

        <div class="p-2.5 sm:p-3 flex flex-col gap-2">
            <div class="flex justify-between items-start gap-1 border-b border-app-border pb-2">
                <button type="button" @click="cycleFormat" :title="$t('pigments.tooltips.otherFormats')"
                    class="flex flex-col items-start text-left cursor-pointer group/format min-w-0 flex-1">
                    <span
                        class="text-[9px] text-app-text-secondary uppercase tracking-wider group-hover/format:text-pigments-brand transition-colors">
                        {{ displayFormatLabel }}
                    </span>
                    <span
                        class="w-full text-xs font-mono font-bold text-app-text group-hover/format:text-pigments-brand transition-colors truncate">
                        {{ displayFormatValue }}
                    </span>
                </button>

                <button type="button" @click="removeColorFromGroup(groupId, color.hex)"
                    :title="$t('pigments.tooltips.deleteColor')"
                    class="text-app-text-secondary hover:text-red-400 transition-colors cursor-pointer shrink-0">
                    <Icon name="material-symbols:close-rounded" class="text-base" />
                </button>
            </div>

            <div class="flex flex-col sm:flex-row gap-1.5 mt-0.5">
                <PigmentsUiBaseButton size="sm" block class="sm:flex-1 px-1.5" icon="material-symbols:label-rounded"
                    :active="activePopover === 'tag'" @click.stop="togglePopover('tag')">
                    <span>{{ $t('pigments.card.tags') }}</span>
                </PigmentsUiBaseButton>

                <PigmentsUiBaseButton size="sm" block class="sm:flex-1 px-1.5" icon="material-symbols:edit-rounded"
                    :active="activePopover === 'note'" @click.stop="togglePopover('note')">
                    <span>{{ $t('pigments.card.note') }}</span>
                </PigmentsUiBaseButton>
            </div>

            <div v-if="color.note" :title="color.note"
                class="text-[12px] bg-app-bg px-2 py-1 rounded border border-app-border truncate text-app-text-secondary flex items-center gap-1">
                <Icon name="material-symbols:comment-rounded" class="text-xs text-pigments-brand shrink-0" />
                <span class="truncate">{{ color.note }}</span>
            </div>

            <div v-if="color.icon"
                class="text-[12px] bg-app-bg px-2 py-1 rounded border border-app-border truncate text-pigments-brand flex items-center gap-1">
                <Icon :name="color.icon" class="text-sm shrink-0" />
                <span>{{ $t('pigments.groups.tagLabel') }}</span>
            </div>
        </div>

        <PigmentsGroupsSwatchPopovers :active-popover="activePopover" :note="color.note" :icon="color.icon"
            @save-note="onSaveNote" @select-icon="onSelectIcon" />
    </div>
</template>