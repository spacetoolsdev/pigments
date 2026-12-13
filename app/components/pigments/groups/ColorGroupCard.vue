<script setup lang="ts">
const props = defineProps<{
    group: PigmentGroup
    groupIndex: number
}>()

const emit = defineEmits<{
    dragStartGroup: [index: number]
    dropOnGroup: [index: number]
    dragStartCard: [payload: { groupId: string; index: number }]
    dropOnCard: [payload: { groupId: string; index: number }]
}>()

const { activeGroupId, minimizedGroups, groupFilters, groupSearches } = usePigments()

const canDragGroup = ref(false)

const isActive = computed(() => activeGroupId.value === props.group.id)
const isMinimized = computed(() => minimizedGroups.value.includes(props.group.id))
const activeFilterIcon = computed(() => groupFilters.value[props.group.id] || '')
const activeSearchTerm = computed(() => groupSearches.value[props.group.id] || '')

const visibleColors = computed(() => {
    const term = activeSearchTerm.value.toLowerCase()
    return props.group.colors.filter((color) => {
        if (activeFilterIcon.value && color.icon !== activeFilterIcon.value) return false
        if (term && (!color.note || !color.note.toLowerCase().includes(term))) return false
        return true
    })
})

const onGroupDragStart = (event: DragEvent) => {
    if (!canDragGroup.value) {
        event.preventDefault()
        return
    }
    emit('dragStartGroup', props.groupIndex)
}
</script>

<template>
    <div :draggable="canDragGroup" @dragstart="onGroupDragStart" @dragend="canDragGroup = false" @dragover.prevent
        @drop="emit('dropOnGroup', groupIndex)" :class="[
            'w-full bg-app-card border-2 rounded-xl transition-colors',
            isActive ? 'border-pigments-brand' : 'border-app-border'
        ]">
        <PigmentsGroupsGroupHeader :group="group" :is-active="isActive" :is-minimized="isMinimized"
            :active-search-term="activeSearchTerm" :active-filter-icon="activeFilterIcon"
            @set-can-drag="canDragGroup = $event" />

        <div v-if="!isMinimized" @dragover.prevent
            @drop.self="emit('dropOnCard', { groupId: group.id, index: group.colors.length })"
            class="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-3 p-3 sm:p-5">
            <div v-if="group.colors.length === 0"
                class="col-span-full w-full flex flex-col items-center justify-center py-8 text-app-text-secondary/60 border-2 border-dashed border-app-border rounded-xl pointer-events-none select-none">
                <Icon name="material-symbols:format-color-fill-rounded" class="text-3xl mb-2" />
                <span class="text-xs font-semibold">
                    {{ $t('pigments.groups.emptyGroup') }}
                </span>
            </div>

            <div v-else-if="visibleColors.length === 0"
                class="col-span-full w-full text-center text-app-text-secondary py-6 text-xs font-semibold">
                {{ $t('pigments.groups.emptyFilterResults') }}
            </div>

            <PigmentsGroupsColorSwatchCard v-for="color in visibleColors" :key="color.hex" :color="color"
                :group-id="group.id" :index="group.colors.indexOf(color)"
                @drag-start-card="emit('dragStartCard', $event)" @drop-on-card="emit('dropOnCard', $event)" />
        </div>
    </div>
</template>