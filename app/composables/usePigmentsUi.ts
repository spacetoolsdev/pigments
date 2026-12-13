export interface PigmentToast {
    id: number
    message: string
    swatchColor?: string
    isError?: boolean
}

export interface ConfirmDialogState {
    isOpen: boolean
    title: string
    message: string
    confirmText: string
    cancelText: string
    resolve: ((value: boolean) => void) | null
}

const emptyConfirmState = (): ConfirmDialogState => ({
    isOpen: false,
    title: '',
    message: '',
    confirmText: '',
    cancelText: '',
    resolve: null
})

export const usePigmentsUi = () => {
    const { t } = useI18n()

    const isInstructionsOpen = useState<boolean>('pigments-instructions-open', () => false)
    const isWorkspaceHidden = useState<boolean>('pigments-workspace-hidden', () => false)
    const toasts = useState<PigmentToast[]>('pigments-toasts', () => [])
    const confirmDialog = useState<ConfirmDialogState>('pigments-confirm', emptyConfirmState)

    const showToast = (message: string, options?: { swatchColor?: string; isError?: boolean }) => {
        const id = Date.now() + Math.random()
        toasts.value.push({ id, message, ...options })
        setTimeout(() => {
            toasts.value = toasts.value.filter(item => item.id !== id)
        }, 3000)
    }

    const askConfirm = (
        title: string,
        message: string,
        confirmText?: string,
        cancelText?: string
    ): Promise<boolean> => {
        return new Promise((resolve) => {
            confirmDialog.value = {
                isOpen: true,
                title,
                message,
                confirmText: confirmText || t('pigments.modals.confirm'),
                cancelText: cancelText || t('pigments.modals.cancel'),
                resolve
            }
        })
    }

    const resolveConfirm = (result: boolean) => {
        confirmDialog.value.resolve?.(result)
        confirmDialog.value = emptyConfirmState()
    }

    const toggleWorkspace = () => {
        isWorkspaceHidden.value = !isWorkspaceHidden.value
    }

    const copyText = async (value: string, swatchColor?: string) => {
        if (!import.meta.client) return
        await navigator.clipboard.writeText(value)
        showToast(t('pigments.toasts.colorCopied', { value }), { swatchColor })
    }

    return {
        isInstructionsOpen,
        isWorkspaceHidden,
        toggleWorkspace,
        toasts,
        confirmDialog,
        showToast,
        askConfirm,
        resolveConfirm,
        copyText
    }
}