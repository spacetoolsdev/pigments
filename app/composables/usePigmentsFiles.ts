export const usePigmentsFiles = () => {
    const { t } = useI18n()
    const { colorGroups, activeGroupId, saveStore } = usePigments()
    const { showToast } = usePigmentsUi()

    const exportJson = () => {
        if (colorGroups.value.length === 0) {
            showToast(t('pigments.toasts.exportEmpty'), { isError: true })
            return
        }
        const blob = new Blob([JSON.stringify(colorGroups.value, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'pigments-backup.json'
        link.click()
        URL.revokeObjectURL(url)
        showToast(t('pigments.toasts.exportSuccess'))
    }

    const importJsonFile = (file: File) => {
        const reader = new FileReader()
        reader.onload = (event) => {
            try {
                const parsed = JSON.parse(String(event.target?.result || ''))
                if (!Array.isArray(parsed)) throw new Error('Invalid format')

                colorGroups.value = parsed
                activeGroupId.value = parsed[0]?.id ?? null
                saveStore()
                showToast(t('pigments.toasts.importSuccess'))
            } catch {
                showToast(t('pigments.toasts.importError'), { isError: true })
            }
        }
        reader.readAsText(file)
    }

    return {
        exportJson,
        importJsonFile
    }
}