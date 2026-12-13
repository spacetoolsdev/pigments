<script setup lang="ts">
const props = defineProps<{
    group: PigmentGroup
    isActive: boolean
    isMinimized: boolean
    activeSearchTerm: string
    activeFilterIcon: string
}>()

const emit = defineEmits<{
    setCanDrag: [value: boolean]
}>()

const {
    setActiveGroup,
    renameGroup,
    deleteGroup,
    toggleGroupMinimize,
    setGroupSearch,
    setGroupFilter
} = usePigments()

const headerRef = ref<HTMLElement | null>(null)
const activePopover = ref<'rename' | 'search' | 'filter' | null>(null)
const renameDraft = ref('')
const searchDraft = ref('')

const uniqueGroupIcons = computed(() => {
    return [...new Set(props.group.colors.map(c => c.icon).filter(Boolean))]
})

const togglePopover = (type: 'rename' | 'search' | 'filter') => {
    if (activePopover.value === type) {
        activePopover.value = null
        return
    }
    if (type === 'rename') renameDraft.value = props.group.name
    if (type === 'search') searchDraft.value = props.activeSearchTerm
    activePopover.value = type
}

const saveRename = () => {
    renameGroup(props.group.id, renameDraft.value)
    activePopover.value = null
}

const applySearch = (term = searchDraft.value) => {
    searchDraft.value = term
    setGroupSearch(props.group.id, term)
    activePopover.value = null
}

const applyFilter = (icon: string) => {
    setGroupFilter(props.group.id, icon)
    activePopover.value = null
}

useClickOutside(headerRef, () => {
    activePopover.value = null
})
</script>

<template>
    <div ref="headerRef" :class="[
        'relative flex flex-col md:flex-row md:justify-between md:items-center gap-2.5 px-4 py-3.5 border-app-border',
        isMinimized ? '' : 'border-b'
    ]">
        <div class="flex items-center gap-2.5 min-w-0">
            <button type="button" @mousedown="emit('setCanDrag', true)" @mouseup="emit('setCanDrag', false)"
                :title="$t('pigments.tooltips.dragReorder')"
                class="text-app-text-secondary hover:text-app-text cursor-grab active:cursor-grabbing flex items-center">
                <Icon name="material-symbols:drag-indicator-rounded" class="text-xl" />
            </button>

            <button type="button" @click="setActiveGroup(group.id)" :title="$t('pigments.tooltips.setActiveGroup')"
                :class="[
                    'flex items-center cursor-pointer transition-colors',
                    isActive ? 'text-pigments-brand' : 'text-app-text-secondary hover:text-app-text'
                ]">
                <Icon
                    :name="isActive ? 'material-symbols:check-box-rounded' : 'material-symbols:check-box-outline-blank-rounded'"
                    class="text-xl" />
            </button>

            <div class="relative min-w-0">
                <button type="button" @click.stop="togglePopover('rename')"
                    :title="$t('pigments.tooltips.editGroupName')"
                    class="max-w-full text-base sm:text-lg font-bold text-app-text hover:text-pigments-brand transition-colors cursor-pointer truncate text-left">
                    {{ group.name }}
                </button>

                <PigmentsUiBasePopover :open="activePopover === 'rename'" align="left" width-class="w-60">
                    <PigmentsUiBaseInput v-model="renameDraft" size="sm"
                        :placeholder="$t('pigments.card.groupNamePlaceholder')" @keydown.enter.prevent="saveRename" />
                    <PigmentsUiBaseButton size="sm" block @click="saveRename">
                        {{ $t('pigments.card.save') }}
                    </PigmentsUiBaseButton>
                </PigmentsUiBasePopover>
            </div>
        </div>

        <div class="flex items-center gap-1.5 shrink-0">
            <div class="relative">
                <PigmentsUiBaseButton size="icon-sm" icon="material-symbols:search-rounded"
                    :active="Boolean(activeSearchTerm)" :title="$t('pigments.tooltips.searchNote')"
                    @click.stop="togglePopover('search')" />

                <PigmentsUiBasePopover :open="activePopover === 'search'" align="right" width-class="w-60">
                    <PigmentsUiBaseInput v-model="searchDraft" size="sm"
                        :placeholder="$t('pigments.card.searchPlaceholder')" @keydown.enter.prevent="applySearch()" />
                    <div class="flex gap-2">
                        <PigmentsUiBaseButton size="sm" class="flex-1" @click="applySearch('')">
                            {{ $t('pigments.card.clearSearch') }}
                        </PigmentsUiBaseButton>
                        <PigmentsUiBaseButton size="sm" class="flex-1" @click="applySearch()">
                            {{ $t('pigments.card.save') }}
                        </PigmentsUiBaseButton>
                    </div>
                </PigmentsUiBasePopover>
            </div>

            <div class="relative">
                <PigmentsUiBaseButton size="icon-sm" icon="material-symbols:filter-alt-rounded"
                    :active="Boolean(activeFilterIcon)" :title="$t('pigments.tooltips.filterTags')"
                    @click.stop="togglePopover('filter')" />

                <PigmentsUiBasePopover :open="activePopover === 'filter'" align="right" width-class="w-56">
                    <p v-if="uniqueGroupIcons.length === 0" class="text-center text-xs text-app-text-secondary py-2">
                        {{ $t('pigments.card.noTags') }}
                    </p>
                    <template v-else>
                        <div class="grid grid-cols-4 gap-1.5">
                            <button v-for="iconName in uniqueGroupIcons" :key="iconName" type="button"
                                @click="applyFilter(iconName)" :class="[
                                    'p-1.5 rounded bg-app-bg border flex items-center justify-center transition-colors cursor-pointer',
                                    activeFilterIcon === iconName
                                        ? 'border-pigments-brand text-pigments-brand'
                                        : 'border-app-border text-app-text-secondary hover:border-pigments-brand hover:text-app-text'
                                ]">
                                <Icon :name="iconName" class="text-lg" />
                            </button>
                        </div>
                        <PigmentsUiBaseButton size="sm" block @click="applyFilter('')">
                            {{ $t('pigments.card.clearFilter') }}
                        </PigmentsUiBaseButton>
                    </template>
                </PigmentsUiBasePopover>
            </div>

            <PigmentsUiBaseButton size="icon-sm"
                :icon="isMinimized ? 'material-symbols:keyboard-arrow-down-rounded' : 'material-symbols:keyboard-arrow-up-rounded'"
                icon-class="text-xl" :title="$t('pigments.tooltips.minimizeGroup')"
                @click="toggleGroupMinimize(group.id)" />

            <PigmentsUiBaseButton size="icon-sm" icon="material-symbols:delete-rounded"
                :title="$t('pigments.tooltips.deleteGroup')" @click="deleteGroup(group.id)" />
        </div>
    </div>
</template>