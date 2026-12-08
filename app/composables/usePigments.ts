import { COLOR_FORMATS, invertColor as invertHexColor, parseColorToRgba, rgbaToHex } from '../utils/colorMath'
import type { ColorFormat } from '../utils/colorMath'

export interface PigmentColor {
    hex: string
    note: string
    icon: string
}

export interface PigmentGroup {
    id: string
    name: string
    colors: PigmentColor[]
}

const DATA_STORAGE_KEY = 'pigments_data'
const FORMAT_STORAGE_KEY = 'pigments_format'

export const usePigments = () => {
    const { t } = useI18n()
    const { showToast, askConfirm } = usePigmentsUi()

    const currentColor = useState<string>('pigments-current-color', () => '#662D91')
    const colorFormat = useState<ColorFormat>('pigments-format', () => 'HEX')
    const colorGroups = useState<PigmentGroup[]>('pigments-groups', () => [])
    const activeGroupId = useState<string | null>('pigments-active-group', () => null)

    const minimizedGroups = useState<string[]>('pigments-minimized', () => [])
    const groupFilters = useState<Record<string, string>>('pigments-filters', () => ({}))
    const groupSearches = useState<Record<string, string>>('pigments-searches', () => ({}))
    const isInitialized = useState<boolean>('pigments-initialized', () => false)

    const saveStore = () => {
        if (!import.meta.client) return
        localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(colorGroups.value))
    }

    const initStore = () => {
        if (!import.meta.client || isInitialized.value) return
        isInitialized.value = true

        const savedFormat = localStorage.getItem(FORMAT_STORAGE_KEY) as ColorFormat | null
        if (savedFormat && COLOR_FORMATS.includes(savedFormat)) {
            colorFormat.value = savedFormat
        }

        const savedData = localStorage.getItem(DATA_STORAGE_KEY)
        if (!savedData) return

        try {
            const parsed = JSON.parse(savedData)
            if (Array.isArray(parsed)) {
                colorGroups.value = parsed
                if (parsed.length > 0 && !activeGroupId.value) {
                    activeGroupId.value = parsed[0].id
                }
            }
        } catch {
            colorGroups.value = []
        }
    }

    const setColorFormat = (format: ColorFormat) => {
        colorFormat.value = format
        if (import.meta.client) {
            localStorage.setItem(FORMAT_STORAGE_KEY, format)
        }
    }

    const setCurrentColor = (input: string) => {
        const rgba = parseColorToRgba(input)
        if (rgba) currentColor.value = rgbaToHex(rgba)
    }

    const invertCurrentColor = () => {
        currentColor.value = invertHexColor(currentColor.value)
    }

    const addGroup = (rawName?: string) => {
        const newGroup: PigmentGroup = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: rawName?.trim() || t('pigments.groups.defaultGroupName'),
            colors: []
        }
        colorGroups.value.push(newGroup)
        activeGroupId.value = newGroup.id
        saveStore()
        return newGroup
    }

    const setActiveGroup = (groupId: string) => {
        activeGroupId.value = groupId
    }

    const renameGroup = (groupId: string, newName: string) => {
        const trimmed = newName.trim()
        const group = colorGroups.value.find(g => g.id === groupId)
        if (!trimmed || !group) return
        group.name = trimmed
        saveStore()
    }

    const deleteGroup = async (groupId: string) => {
        const group = colorGroups.value.find(g => g.id === groupId)
        if (!group) return

        const confirmed = await askConfirm(
            t('pigments.modals.deleteGroupTitle'),
            t('pigments.modals.deleteGroupMessage', { name: group.name }),
            t('pigments.modals.delete'),
            t('pigments.modals.cancel')
        )
        if (!confirmed) return

        colorGroups.value = colorGroups.value.filter(g => g.id !== groupId)
        if (activeGroupId.value === groupId) {
            activeGroupId.value = colorGroups.value[0]?.id ?? null
        }
        saveStore()
    }

    const reorderGroups = (fromIndex: number, toIndex: number) => {
        if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return
        const list = [...colorGroups.value]
        const [moved] = list.splice(fromIndex, 1)
        if (!moved) return
        list.splice(toIndex, 0, moved)
        colorGroups.value = list
        saveStore()
    }

    const toggleGroupMinimize = (groupId: string) => {
        if (minimizedGroups.value.includes(groupId)) {
            minimizedGroups.value = minimizedGroups.value.filter(id => id !== groupId)
        } else {
            minimizedGroups.value.push(groupId)
        }
    }

    const setGroupSearch = (groupId: string, term: string) => {
        const trimmed = term.trim()
        if (trimmed) groupSearches.value[groupId] = trimmed
        else delete groupSearches.value[groupId]
    }

    const setGroupFilter = (groupId: string, icon: string) => {
        if (icon) groupFilters.value[groupId] = icon
        else delete groupFilters.value[groupId]
    }

    const addColorToActiveGroup = (hexOverride?: string) => {
        const hex = (hexOverride || currentColor.value).toUpperCase()
        if (colorGroups.value.length === 0) addGroup()

        const targetGroup = colorGroups.value.find(g => g.id === activeGroupId.value) || colorGroups.value[0]
        if (!targetGroup) return

        if (targetGroup.colors.some(c => c.hex === hex)) {
            showToast(t('pigments.toasts.colorDuplicate'), { isError: true })
            return
        }

        targetGroup.colors.push({ hex, note: '', icon: '' })
        saveStore()
        showToast(t('pigments.toasts.colorAdded', { value: hex }), { swatchColor: hex })
    }

    const removeColorFromGroup = (groupId: string, colorHex: string) => {
        const group = colorGroups.value.find(g => g.id === groupId)
        if (!group) return
        group.colors = group.colors.filter(c => c.hex !== colorHex)
        saveStore()
    }

    const updateColorField = (groupId: string, colorHex: string, field: 'note' | 'icon', value: string) => {
        const item = colorGroups.value.find(g => g.id === groupId)?.colors.find(c => c.hex === colorHex)
        if (!item) return
        item[field] = field === 'note' ? value.trim() : value
        saveStore()
    }

    const moveColorCard = (fromGroupId: string, fromIndex: number, toGroupId: string, toIndex: number) => {
        const fromGroup = colorGroups.value.find(g => g.id === fromGroupId)
        const toGroup = colorGroups.value.find(g => g.id === toGroupId)
        if (!fromGroup || !toGroup) return

        const [movedColor] = fromGroup.colors.splice(fromIndex, 1)
        if (!movedColor) return

        // Evita duplicata ao mover para outro grupo
        if (fromGroupId !== toGroupId && toGroup.colors.some(c => c.hex === movedColor.hex)) {
            fromGroup.colors.splice(fromIndex, 0, movedColor)
            showToast(t('pigments.toasts.colorDuplicate'), { isError: true })
            return
        }

        toGroup.colors.splice(toIndex, 0, movedColor)
        saveStore()
    }

    const clearAllHistory = async () => {
        const confirmed = await askConfirm(
            t('pigments.modals.clearHistoryTitle'),
            t('pigments.modals.clearHistoryMessage'),
            t('pigments.modals.confirm'),
            t('pigments.modals.cancel')
        )
        if (!confirmed) return

        colorGroups.value = []
        activeGroupId.value = null
        minimizedGroups.value = []
        groupFilters.value = {}
        groupSearches.value = {}
        saveStore()
        showToast(t('pigments.toasts.allCleared'))
    }

    return {
        currentColor,
        colorFormat,
        colorGroups,
        activeGroupId,
        minimizedGroups,
        groupFilters,
        groupSearches,
        saveStore,
        initStore,
        setColorFormat,
        setCurrentColor,
        invertCurrentColor,
        addGroup,
        setActiveGroup,
        renameGroup,
        deleteGroup,
        reorderGroups,
        toggleGroupMinimize,
        setGroupSearch,
        setGroupFilter,
        addColorToActiveGroup,
        removeColorFromGroup,
        updateColorField,
        moveColorCard,
        clearAllHistory
    }
}