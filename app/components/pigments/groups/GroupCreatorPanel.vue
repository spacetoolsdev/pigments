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

        <button type="button" @click="handleCreateGroup"
            class="w-full py-2 px-4 text-xs font-bold bg-pigments-brand hover:bg-pigments-brand-hover text-white rounded-lg cursor-pointer transition-colors flex justify-center items-center gap-1.5">
            <Icon name="material-symbols-light:create-new-folder-outline-rounded" class="text-lg" />
            <span>{{ $t('pigments.groups.createGroup') }}</span>
        </button>

        <button type="button" @click="clearAllHistory"
            class="w-full bg-app-bg border border-app-border text-app-text-secondary hover:text-red-400 hover:border-red-400/50 py-2 rounded-lg font-semibold text-xs transition-colors cursor-pointer flex justify-center items-center gap-1.5">
            <Icon name="material-symbols-light:delete-sweep-outline-rounded" class="text-lg" />
            <span>{{ $t('pigments.groups.clearHistory') }}</span>
        </button>
    </div>
</template>