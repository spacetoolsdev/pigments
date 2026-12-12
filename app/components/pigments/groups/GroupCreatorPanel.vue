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
        <input v-model="groupName" type="text" @keydown.enter.prevent="handleCreateGroup"
            :placeholder="$t('pigments.groups.newGroupPlaceholder')"
            class="w-full px-3 py-2.5 border border-app-border rounded-lg text-xs bg-app-bg text-app-text focus:outline-none focus:border-pigments-brand transition-colors" />

        <PigmentsUiBaseButton block icon="material-symbols:create-new-folder-rounded" @click="handleCreateGroup">
            <span>{{ $t('pigments.groups.createGroup') }}</span>
        </PigmentsUiBaseButton>

        <PigmentsUiBaseButton block icon="material-symbols:delete-sweep-rounded" @click="clearAllHistory">
            <span>{{ $t('pigments.groups.clearHistory') }}</span>
        </PigmentsUiBaseButton>
    </div>
</template>