<script setup lang="ts">
const { addGroup, clearAllHistory } = usePigments()
const groupName = ref('')

const handleCreateGroup = () => {
    addGroup(groupName.value)
    groupName.value = ''
}
</script>

<template>
    <div class="bg-app-card border border-app-border rounded-xl p-5 flex flex-col gap-3">
        <PigmentsUiBaseInput v-model="groupName" :placeholder="$t('pigments.groups.newGroupPlaceholder')"
            @keydown.enter.prevent="handleCreateGroup" />

        <PigmentsUiBaseButton block icon="material-symbols:ad-group" @click="handleCreateGroup">
            <span>{{ $t('pigments.groups.createGroup') }}</span>
        </PigmentsUiBaseButton>

        <PigmentsUiBaseButton block icon="material-symbols:delete-sweep-rounded" @click="clearAllHistory">
            <span>{{ $t('pigments.groups.clearHistory') }}</span>
        </PigmentsUiBaseButton>
    </div>
</template>