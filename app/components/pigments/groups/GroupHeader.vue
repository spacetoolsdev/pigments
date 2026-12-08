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
        'relative flex justify-between items-center px-4 py-3.5 border-app-border',
        isMinimized ? '' : 'border-b'
    ]">
        <div class="flex items-center gap-2.5 min-w-0">
            <button type="button" @mousedown="emit('setCanDrag', true)" @mouseup="emit('setCanDrag', false)"
                :title="$t('pigments.tooltips.dragReorder')"
                class="text-app-text-secondary hover:text-app-text cursor-grab active:cursor-grabbing flex items-center">
                <Icon name="material-symbols-light:drag-indicator-rounded" class="text-xl" />
            </button>

            <button type="button" @click="setActiveGroup(group.id)" :title="$t('pigments.tooltips.setActiveGroup')"
                :class="[
                    'flex items-center cursor-pointer transition-colors',
                    isActive ? 'text-pigments-brand' : 'text-app-text-secondary hover:text-app-text'
                ]">
                <Icon
                    :name="isActive ? 'material-symbols-light:check-box-outline-rounded' : 'material-symbols-light:check-box-outline-blank-rounded'"
                    class="text-xl" />
            </button>

            <button type="button" @click.stop="togglePopover('rename')" :title="$t('pigments.tooltips.editGroupName')"
                class="text-base sm:text-lg font-bold text-app-text hover:text-pigments-brand transition-colors cursor-pointer truncate text-left">
                {{ group.name }}
            </button>
        </div>

        <div class="flex items-center gap-1 shrink-0">
            <button type="button" @click.stop="togglePopover('search')" :title="$t('pigments.tooltips.searchNote')"
                :class="[
                    'w-8 h-8 rounded-lg flex items-center justify-center hover:bg-app-bg transition-colors cursor-pointer',
                    activeSearchTerm ? 'text-pigments-brand' : 'text-app-text-secondary hover:text-pigments-brand'
                ]">
                <Icon name="material-symbols-light:search-rounded" class="text-lg" />
            </button>

            <button type="button" @click.stop="togglePopover('filter')" :title="$t('pigments.tooltips.filterTags')"
                :class="[
                    'w-8 h-8 rounded-lg flex items-center justify-center hover:bg-app-bg transition-colors cursor-pointer',
                    activeFilterIcon ? 'text-pigments-brand' : 'text-app-text-secondary hover:text-pigments-brand'
                ]">
                <Icon name="material-symbols-light:filter-alt-outline-rounded" class="text-lg" />
            </button>

            <button type="button" @click="toggleGroupMinimize(group.id)" :title="$t('pigments.tooltips.minimizeGroup')"
                class="w-8 h-8 rounded-lg flex items-center justify-center text-app-text-secondary hover:text-app-text hover:bg-app-bg transition-colors cursor-pointer">
                <Icon
                    :name="isMinimized ? 'material-symbols-light:keyboard-arrow-down-rounded' : 'material-symbols-light:keyboard-arrow-up-rounded'"
                    class="text-xl" />
            </button>

            <button type="button" @click="deleteGroup(group.id)" :title="$t('pigments.tooltips.deleteGroup')"
                class="w-8 h-8 rounded-lg flex items-center justify-center text-app-text-secondary hover:text-red-400 hover:bg-app-bg transition-colors cursor-pointer">
                <Icon name="material-symbols-light:delete-outline-rounded" class="text-lg" />
            </button>
        </div>

        <div v-if="activePopover === 'rename'" @click.stop
            class="absolute left-12 top-full mt-1.5 z-40 w-60 rounded-lg border border-pigments-brand bg-app-card p-3 shadow-xl flex flex-col gap-2">
            <input v-model="renameDraft" type="text" @keydown.enter.prevent="saveRename"
                :placeholder="$t('pigments.card.groupNamePlaceholder')"
                class="w-full bg-app-bg border border-app-border text-app-text text-xs p-2 rounded focus:outline-none focus:border-pigments-brand" />
            <button type="button" @click="saveRename"
                class="w-full bg-pigments-brand hover:bg-pigments-brand-hover text-white text-xs font-semibold py-1.5 rounded transition-colors cursor-pointer">
                {{ $t('pigments.card.save') }}
            </button>
        </div>

        <div v-if="activePopover === 'search'" @click.stop
            class="absolute right-16 top-full mt-1.5 z-40 w-60 rounded-lg border border-pigments-brand bg-app-card p-3 shadow-xl flex flex-col gap-2">
            <input v-model="searchDraft" type="text" @keydown.enter.prevent="applySearch()"
                :placeholder="$t('pigments.card.searchPlaceholder')"
                class="w-full bg-app-bg border border-app-border text-app-text text-xs p-2 rounded focus:outline-none focus:border-pigments-brand" />
            <div class="flex gap-2">
                <button type="button" @click="applySearch('')"
                    class="flex-1 bg-app-bg text-app-text-secondary hover:text-red-400 text-xs py-1.5 rounded border border-app-border transition-colors cursor-pointer">
                    {{ $t('pigments.card.clearSearch') }}
                </button>
                <button type="button" @click="applySearch()"
                    class="flex-1 bg-pigments-brand hover:bg-pigments-brand-hover text-white text-xs font-semibold py-1.5 rounded transition-colors cursor-pointer">
                    {{ $t('pigments.card.save') }}
                </button>
            </div>
        </div>

        <div v-if="activePopover === 'filter'" @click.stop
            class="absolute right-8 top-full mt-1.5 z-40 w-56 rounded-lg border border-pigments-brand bg-app-card p-3 shadow-xl flex flex-col gap-2">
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
                <button type="button" @click="applyFilter('')"
                    class="w-full bg-app-bg text-app-text-secondary hover:text-red-400 text-xs py-1.5 rounded border border-app-border transition-colors cursor-pointer">
                    {{ $t('pigments.card.clearFilter') }}
                </button>
            </template>
        </div>
    </div>
</template>