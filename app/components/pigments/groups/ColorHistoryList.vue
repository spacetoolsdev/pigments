<script setup lang="ts">
const { colorGroups, reorderGroups, moveColorCard } = usePigments()

const draggedGroupIndex = ref<number | null>(null)
const draggedCard = ref<{ groupId: string; index: number } | null>(null)

const handleDragStartGroup = (index: number) => {
    draggedGroupIndex.value = index
    draggedCard.value = null
}

const handleDropOnGroup = (targetIndex: number) => {
    if (draggedGroupIndex.value === null) return
    reorderGroups(draggedGroupIndex.value, targetIndex)
    draggedGroupIndex.value = null
}

const handleDragStartCard = (payload: { groupId: string; index: number }) => {
    draggedCard.value = payload
    draggedGroupIndex.value = null
}

const handleDropOnCard = (target: { groupId: string; index: number }) => {
    if (!draggedCard.value) return
    moveColorCard(
        draggedCard.value.groupId,
        draggedCard.value.index,
        target.groupId,
        target.index
    )
    draggedCard.value = null
}
</script>

<template>
    <section class="w-full flex flex-col gap-5">
        <div v-if="colorGroups.length === 0"
            class="flex flex-col items-center justify-center py-14 px-6 border border-dashed border-app-border rounded-xl bg-app-card/50 text-center">
            <Icon name="material-symbols-light:palette-outline-rounded" class="text-4xl text-app-text-secondary mb-3" />
            <h2 class="text-base sm:text-lg font-bold text-app-text">
                {{ $t('pigments.groups.emptyTitle') }}
            </h2>
            <p class="text-xs sm:text-sm text-app-text-secondary mt-1">
                {{ $t('pigments.groups.emptyMessage') }}
            </p>
        </div>

        <PigmentsGroupsColorGroupCard v-for="(group, index) in colorGroups" :key="group.id" :group="group"
            :group-index="index" @drag-start-group="handleDragStartGroup" @drop-on-group="handleDropOnGroup"
            @drag-start-card="handleDragStartCard" @drop-on-card="handleDropOnCard" />
    </section>
</template>