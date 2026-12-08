export const useCanvasExtractor = (
    containerRef: Ref<HTMLElement | null>,
    canvasRef: Ref<HTMLCanvasElement | null>,
    fileInputRef: Ref<HTMLInputElement | null>
) => {
    const { setCurrentColor, addColorToActiveGroup } = usePigments()

    const hasImage = ref(false)
    const isDragOver = ref(false)
    const scale = ref(1)
    const panX = ref(0)
    const panY = ref(0)

    let loadedImage: HTMLImageElement | null = null
    let isDragging = false
    let hasMoved = false
    let startX = 0
    let startY = 0
    let resizeObserver: ResizeObserver | null = null
    let pixelCtx: CanvasRenderingContext2D | null = null

    const zoomPercentage = computed(() => `${Math.round(scale.value * 100)}%`)

    const drawCanvas = () => {
        const canvas = canvasRef.value
        const ctx = canvas?.getContext('2d', { willReadFrequently: true })
        if (!canvas || !ctx) return

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        if (!loadedImage) return

        ctx.save()
        ctx.translate(panX.value, panY.value)
        ctx.scale(scale.value, scale.value)
        ctx.imageSmoothingEnabled = scale.value < 3
        ctx.drawImage(loadedImage, 0, 0)

        // Exibe grade de pixels em níveis altos de zoom
        if (scale.value > 15) {
            ctx.lineWidth = 1 / scale.value
            ctx.strokeStyle = 'rgba(128, 128, 128, 0.45)'
            ctx.beginPath()

            for (let x = 0; x <= loadedImage.width; x++) {
                ctx.moveTo(x, 0)
                ctx.lineTo(x, loadedImage.height)
            }
            for (let y = 0; y <= loadedImage.height; y++) {
                ctx.moveTo(0, y)
                ctx.lineTo(loadedImage.width, y)
            }
            ctx.stroke()
        }

        ctx.restore()
    }

    const resetView = () => {
        const canvas = canvasRef.value
        if (!canvas || !loadedImage) return

        const fitScale = Math.min(
            (canvas.width * 0.9) / loadedImage.width,
            (canvas.height * 0.9) / loadedImage.height,
            1
        )
        scale.value = fitScale > 0 ? fitScale : 1
        panX.value = (canvas.width - loadedImage.width * scale.value) / 2
        panY.value = (canvas.height - loadedImage.height * scale.value) / 2
    }

    const syncCanvasSize = () => {
        const container = containerRef.value
        const canvas = canvasRef.value
        if (!container || !canvas) return

        canvas.width = container.clientWidth
        canvas.height = container.clientHeight
        drawCanvas()
    }

    const readImageFile = (file: File) => {
        if (!file.type.startsWith('image/')) return
        const reader = new FileReader()
        reader.onload = (e) => {
            if (typeof e.target?.result !== 'string') return
            const img = new Image()
            img.onload = () => {
                loadedImage = img
                hasImage.value = true
                syncCanvasSize()
                resetView()
                drawCanvas()
            }
            img.src = e.target.result
        }
        reader.readAsDataURL(file)
    }

    const onFileChange = (event: Event) => {
        const target = event.target as HTMLInputElement
        const file = target.files?.[0]
        if (file) {
            readImageFile(file)
            target.value = ''
        }
    }

    const onDrop = (event: DragEvent) => {
        isDragOver.value = false
        const file = event.dataTransfer?.files?.[0]
        if (file) readImageFile(file)
    }

    const onWindowPaste = (event: ClipboardEvent) => {
        const items = event.clipboardData?.items
        if (!items) return

        for (const item of items) {
            if (item.type.includes('image')) {
                const file = item.getAsFile()
                if (file) {
                    readImageFile(file)
                    break
                }
            }
        }
    }

    const clearCanvas = () => {
        loadedImage = null
        hasImage.value = false
        scale.value = 1
        panX.value = 0
        panY.value = 0
        if (fileInputRef.value) fileInputRef.value.value = ''
        drawCanvas()
    }

    const onMouseDown = (event: MouseEvent) => {
        if (!loadedImage) return
        isDragging = true
        hasMoved = false
        startX = event.clientX - panX.value
        startY = event.clientY - panY.value
    }

    const onMouseMove = (event: MouseEvent) => {
        if (!isDragging) return
        const dx = event.clientX - startX - panX.value
        const dy = event.clientY - startY - panY.value
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) hasMoved = true
        panX.value = event.clientX - startX
        panY.value = event.clientY - startY
        drawCanvas()
    }

    const onMouseUp = () => {
        isDragging = false
    }

    const onWheel = (event: WheelEvent) => {
        const canvas = canvasRef.value
        if (!canvas || !loadedImage) return

        const rect = canvas.getBoundingClientRect()
        const mouseX = event.clientX - rect.left
        const mouseY = event.clientY - rect.top

        const zoom = Math.exp((event.deltaY < 0 ? 1 : -1) * 0.12)
        const nextScale = scale.value * zoom

        if (nextScale >= 0.1 && nextScale <= 100) {
            panX.value = mouseX - (mouseX - panX.value) * zoom
            panY.value = mouseY - (mouseY - panY.value) * zoom
            scale.value = nextScale
            drawCanvas()
        }
    }

    const onCanvasClick = (event: MouseEvent) => {
        const canvas = canvasRef.value
        if (!canvas || !loadedImage || hasMoved) return

        const rect = canvas.getBoundingClientRect()
        const imgX = Math.floor((event.clientX - rect.left - panX.value) / scale.value)
        const imgY = Math.floor((event.clientY - rect.top - panY.value) / scale.value)

        if (imgX < 0 || imgX >= loadedImage.width || imgY < 0 || imgY >= loadedImage.height) return

        if (!pixelCtx) {
            const tempCanvas = document.createElement('canvas')
            tempCanvas.width = 1
            tempCanvas.height = 1
            pixelCtx = tempCanvas.getContext('2d', { willReadFrequently: true })
        }
        if (!pixelCtx) return

        pixelCtx.clearRect(0, 0, 1, 1)
        pixelCtx.drawImage(loadedImage, imgX, imgY, 1, 1, 0, 0, 1, 1)
        const [r = 0, g = 0, b = 0, a = 255] = pixelCtx.getImageData(0, 0, 1, 1).data
        const hex = rgbaToHex({ r, g, b, a: a / 255 })

        setCurrentColor(hex)
        addColorToActiveGroup(hex)
    }

    onMounted(() => {
        syncCanvasSize()
        window.addEventListener('paste', onWindowPaste)
        if (containerRef.value) {
            resizeObserver = new ResizeObserver(syncCanvasSize)
            resizeObserver.observe(containerRef.value)
        }
    })

    onUnmounted(() => {
        window.removeEventListener('paste', onWindowPaste)
        resizeObserver?.disconnect()
    })

    return {
        hasImage,
        isDragOver,
        zoomPercentage,
        onFileChange,
        onDrop,
        clearCanvas,
        onMouseDown,
        onMouseMove,
        onMouseUp,
        onWheel,
        onCanvasClick
    }
}