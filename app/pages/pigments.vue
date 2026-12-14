<script setup lang="ts">
definePageMeta({
    layout: 'pigments'
})

const { t, locale } = useI18n()
const { site } = useAppConfig()
const { initStore } = usePigments()
const { isWorkspaceHidden } = usePigmentsUi()

const ogImageUrl = `${site.url}/pigments/og-image.png`

useSeoMeta({
    title: () => t('pigments.seo.title'),
    description: () => t('pigments.seo.description'),
    ogTitle: () => t('pigments.seo.title'),
    ogDescription: () => t('pigments.seo.description'),
    ogImage: ogImageUrl,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => t('pigments.seo.ogAlt')
})

useSchemaOrg([
    defineSoftwareApp({
        '@type': 'WebApplication',
        name: `Pigments - ${site.name}`,
        description: () => t('pigments.seo.description'),
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        inLanguage: () => locale.value,
        offers: {
            price: 0,
            priceCurrency: 'USD'
        }
    })
])

onMounted(() => {
    initStore()
})
</script>

<template>
    <main class="w-full mx-auto max-w-[1600px] px-4 py-8 lg:py-10 flex flex-col gap-8">
        <div v-show="!isWorkspaceHidden" class="w-full flex flex-col lg:flex-row gap-6 items-start">
            <PigmentsCanvasExtractor />

            <aside class="w-full lg:w-[360px] shrink-0 flex flex-col gap-5 lg:sticky lg:top-20">
                <PigmentsPickerColorPickerPanel />
                <PigmentsGroupsGroupCreatorPanel />
            </aside>
        </div>

        <PigmentsGroupsColorHistoryList />

        <PigmentsUiInstructionsModal />
        <PigmentsUiConfirmModal />
        <PigmentsUiToastNotification />
    </main>
</template>