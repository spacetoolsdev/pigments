<script setup lang="ts">
withDefaults(defineProps<{
    mobile?: boolean
}>(), {
    mobile: false
})

const {
    isOpen,
    dropdownRef,
    languages,
    locale,
    currentLanguageLabel,
    openMenu,
    closeMenu,
    changeLanguage
} = useLanguageSwitcher()

const handlePointerEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
        openMenu()
    }
}

const handlePointerLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
        closeMenu()
    }
}
</script>

<template>
    <div ref="dropdownRef" :class="['relative text-left', mobile ? 'block w-full' : 'inline-block']"
        @pointerenter="handlePointerEnter" @pointerleave="handlePointerLeave">
        <PigmentsUiBaseButton :block="mobile" icon="material-symbols:globe"
            right-icon="material-symbols:keyboard-arrow-down-rounded" :right-icon-class="[
                'text-base transition-transform duration-200',
                mobile ? 'ml-auto' : '',
                isOpen ? 'rotate-180' : ''
            ]" :active="isOpen" :aria-label="$t('pigments.aria.selectLanguage')" @click="isOpen = !isOpen">
            <span v-if="mobile" class="truncate">{{ currentLanguageLabel }}</span>
        </PigmentsUiBaseButton>

        <PigmentsUiBaseTransition>
            <div v-if="isOpen" :class="[
                'absolute mt-1.5 rounded-lg border border-app-border bg-app-card p-1.5 shadow-lg z-50',
                mobile ? 'left-0 right-0 min-w-44 origin-top' : 'right-0 w-40 origin-top-right'
            ]">
                <div class="flex flex-col gap-0.5">
                    <button v-for="lang in languages" :key="lang.code" type="button" @click="changeLanguage(lang.code)"
                        :class="[
                            'w-full flex items-center justify-between rounded-md text-left cursor-pointer select-none transition-colors',
                            mobile ? 'px-3 py-2.5 text-sm font-medium' : 'px-2.5 py-1.5 text-xs font-medium',
                            locale === lang.code
                                ? 'bg-pigments-brand text-white'
                                : 'text-app-text hover:bg-app-bg'
                        ]">
                        <span>{{ lang.label }}</span>
                        <Icon v-if="locale === lang.code" name="material-symbols:check-rounded"
                            class="text-base shrink-0" />
                    </button>
                </div>
            </div>
        </PigmentsUiBaseTransition>
    </div>
</template>