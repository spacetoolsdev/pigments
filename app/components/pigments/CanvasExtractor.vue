<script setup lang="ts">
const containerRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const fileInputRef = ref<HTMLInputElement | null>(null)

const {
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
} = useCanvasExtractor(containerRef, canvasRef, fileInputRef)
</script>

<template>
    <div class="flex-1 w-full flex flex-col min-w-0 bg-app-card border border-app-border rounded-xl overflow-hidden">
        <div
            class="w-full h-12 bg-app-card border-b border-app-border flex justify-between items-center px-4 sm:px-5 text-app-text-secondary font-semibold text-xs">
            <span class="tracking-wider font-mono">
                {{ $t('pigments.canvas.zoom') }}: {{ zoomPercentage }}
            </span>

            <div class="flex items-center gap-2">
                <PigmentsUiBaseButton v-if="hasImage" size="sm" icon="material-symbols:close-rounded" @click="clearCanvas">
                    <span>{{ $t('pigments.canvas.clear') }}</span>
                </PigmentsUiBaseButton>

                <PigmentsUiBaseButton as="label" size="sm" icon="material-symbols:add-photo-alternate-rounded">
                    <span>{{ $t('pigments.canvas.loadImage') }}</span>
                    <input ref="fileInputRef" type="file" accept="image/*" class="hidden" @change="onFileChange" />
                </PigmentsUiBaseButton>
            </div>
        </div>

        <div ref="containerRef" @dragover.prevent="isDragOver = true" @dragleave="isDragOver = false"
            @drop.prevent="onDrop" :class="[
                'w-full h-[50vh] lg:h-[72vh] min-h-[420px] relative flex justify-center items-center bg-app-bg/40 transition-colors',
                isDragOver ? 'ring-2 ring-inset ring-pigments-brand bg-pigments-brand/5' : ''
            ]">
            <div v-if="!hasImage"
                class="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 pointer-events-none">
                <div
                    class="w-full max-w-md p-8 sm:p-10 border-2 border-dashed border-app-border rounded-2xl bg-app-card/80 flex flex-col items-center gap-4">
                    <div
                        class="w-14 h-14 rounded-full bg-app-bg border border-app-border flex items-center justify-center text-pigments-brand">
                        <Icon name="material-symbols:image-rounded" class="text-3xl" />
                    </div>
                    <div>
                        <h2 class="text-base sm:text-lg font-bold text-app-text mb-1.5">
                            {{ $t('pigments.canvas.placeholderTitle') }}
                        </h2>
                        <p class="text-xs sm:text-sm text-app-text-secondary leading-relaxed">
                            {{ $t('pigments.canvas.placeholderText1') }}
                            <kbd
                                class="bg-app-bg border border-app-border px-1.5 py-0.5 rounded text-xs font-mono text-app-text mx-1">Ctrl+V</kbd>
                            {{ $t('pigments.canvas.placeholderText2') }}
                        </p>
                    </div>
                </div>
            </div>

            <canvas ref="canvasRef" @mousedown="onMouseDown" @mousemove="onMouseMove" @mouseup="onMouseUp"
                @mouseleave="onMouseUp" @wheel.prevent="onWheel" @click="onCanvasClick" :class="[
                    'block w-full h-full relative z-20 transition-opacity duration-300',
                    hasImage ? 'opacity-100 cursor-crosshair' : 'opacity-0 pointer-events-none'
                ]" style="image-rendering: pixelated;" />
        </div>
    </div>
</template>