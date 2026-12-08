export const COLOR_FORMATS = ['HEX', 'RGB', 'HSL', 'CMYK'] as const
export type ColorFormat = (typeof COLOR_FORMATS)[number]

export interface RGBA {
    r: number
    g: number
    b: number
    a: number
}

export interface HSVA {
    h: number
    s: number
    v: number
    a: number
}

export interface FormattedColors {
    HEX: string
    RGB: string
    HSL: string
    CMYK: string
}

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val))
const toHexByte = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0').toUpperCase()

const hueSectorToRgb = (h: number, c: number, x: number): [number, number, number] => {
    if (h < 60) return [c, x, 0]
    if (h < 120) return [x, c, 0]
    if (h < 180) return [0, c, x]
    if (h < 240) return [0, x, c]
    if (h < 300) return [x, 0, c]
    return [c, 0, x]
}

const toRgbaFromSector = (h: number, c: number, m: number, a: number): RGBA => {
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
    const [r1, g1, b1] = hueSectorToRgb(h, c, x)
    return {
        r: Math.round((r1 + m) * 255),
        g: Math.round((g1 + m) * 255),
        b: Math.round((b1 + m) * 255),
        a
    }
}

export const rgbaToHex = ({ r, g, b, a }: RGBA): string => {
    const base = `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`
    return a < 0.999 ? `${base}${toHexByte(a * 255)}` : base
}

export const parseColorToRgba = (input: string): RGBA | null => {
    const raw = input.trim()
    if (!raw) return null

    if (raw.startsWith('#')) {
        const hex = raw.slice(1)
        if (!/^[0-9a-fA-F]+$/.test(hex)) return null

        if (hex.length === 3 || hex.length === 4) {
            return {
                r: parseInt(hex[0]! + hex[0]!, 16),
                g: parseInt(hex[1]! + hex[1]!, 16),
                b: parseInt(hex[2]! + hex[2]!, 16),
                a: hex.length === 4 ? parseInt(hex[3]! + hex[3]!, 16) / 255 : 1
            }
        }

        if (hex.length === 6 || hex.length === 8) {
            return {
                r: parseInt(hex.slice(0, 2), 16),
                g: parseInt(hex.slice(2, 4), 16),
                b: parseInt(hex.slice(4, 6), 16),
                a: hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1
            }
        }
        return null
    }

    const hslMatch = raw.match(/^(?:hsla?\()?([0-9.]+)°?\s*,\s*([0-9.]+)%\s*,\s*([0-9.]+)%(?:\s*,\s*([0-9.]+))?\)?$/i)
    if (hslMatch) {
        const h = ((parseFloat(hslMatch[1]!) % 360) + 360) % 360
        const s = clamp(parseFloat(hslMatch[2]!) / 100, 0, 1)
        const l = clamp(parseFloat(hslMatch[3]!) / 100, 0, 1)
        const a = hslMatch[4] !== undefined ? clamp(parseFloat(hslMatch[4]), 0, 1) : 1
        const c = (1 - Math.abs(2 * l - 1)) * s
        return toRgbaFromSector(h, c, l - c / 2, a)
    }

    const rgbMatch = raw.match(/^(?:rgba?\()?([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)(?:\s*,\s*([0-9.]+))?\)?$/i)
    if (rgbMatch) {
        return {
            r: clamp(parseFloat(rgbMatch[1]!), 0, 255),
            g: clamp(parseFloat(rgbMatch[2]!), 0, 255),
            b: clamp(parseFloat(rgbMatch[3]!), 0, 255),
            a: rgbMatch[4] !== undefined ? clamp(parseFloat(rgbMatch[4]), 0, 1) : 1
        }
    }

    return null
}

export const rgbaToHsva = ({ r, g, b, a }: RGBA): HSVA => {
    const rn = r / 255
    const gn = g / 255
    const bn = b / 255
    const max = Math.max(rn, gn, bn)
    const min = Math.min(rn, gn, bn)
    const d = max - min

    let h = 0
    if (d !== 0) {
        if (max === rn) h = ((gn - bn) / d) % 6
        else if (max === gn) h = (bn - rn) / d + 2
        else h = (rn - gn) / d + 4
        h = Math.round(h * 60)
        if (h < 0) h += 360
    }

    return { h, s: max === 0 ? 0 : d / max, v: max, a }
}

export const hsvaToRgba = ({ h, s, v, a }: HSVA): RGBA => {
    const c = v * s
    return toRgbaFromSector(h, c, v - c, a)
}

export const hsvaToHex = (hsva: HSVA): string => rgbaToHex(hsvaToRgba(hsva))

export const getFormattedColors = (hex: string): FormattedColors => {
    const rgba = parseColorToRgba(hex) ?? { r: 102, g: 45, b: 145, a: 1 }
    const { r, g, b, a } = rgba
    const alphaStr = a < 0.999 ? `, ${a.toFixed(2)}` : ''

    const rn = r / 255
    const gn = g / 255
    const bn = b / 255
    const max = Math.max(rn, gn, bn)
    const min = Math.min(rn, gn, bn)
    const l = (max + min) / 2
    let h = 0
    let s = 0

    if (max !== min) {
        const d = max - min
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
        if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0)
        else if (max === gn) h = (bn - rn) / d + 2
        else h = (rn - gn) / d + 4
        h *= 60
    }

    const k = 1 - max
    const invK = k < 0.999 ? 1 - k : 0
    const c = invK ? (1 - rn - k) / invK : 0
    const m = invK ? (1 - gn - k) / invK : 0
    const y = invK ? (1 - bn - k) / invK : 0

    return {
        HEX: rgbaToHex(rgba),
        RGB: `${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}${alphaStr}`,
        HSL: `${Math.round(h)}°, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%${alphaStr}`,
        CMYK: `${Math.round(c * 100)}%, ${Math.round(m * 100)}%, ${Math.round(y * 100)}%, ${Math.round(k * 100)}%`
    }
}

export const getContrastText = (hex: string): string => {
    const rgba = parseColorToRgba(hex)
    if (!rgba) return '#FAFAFA'
    const [r, g, b] = [rgba.r, rgba.g, rgba.b].map((v) => {
        const s = v / 255
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
    })
    const luminance = 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
    return luminance > 0.5 ? '#18181B' : '#FAFAFA'
}

export const mixColors = (hexA: string, hexB: string, ratio: number, alpha = 1): string => {
    const cA = parseColorToRgba(hexA) ?? { r: 255, g: 255, b: 255, a: 1 }
    const cB = parseColorToRgba(hexB) ?? { r: 0, g: 0, b: 0, a: 1 }
    const t = clamp(ratio, 0, 1)
    return rgbaToHex({
        r: cA.r + (cB.r - cA.r) * t,
        g: cA.g + (cB.g - cA.g) * t,
        b: cA.b + (cB.b - cA.b) * t,
        a: alpha
    })
}

export const generateVariations = (hex: string, count = 5): string[] => {
    const rgba = parseColorToRgba(hex)
    if (!rgba) return []
    const solid = rgbaToHex({ ...rgba, a: 1 })
    const lighter = mixColors(solid, '#FFFFFF', 0.45, 1)
    const darker = mixColors(solid, '#000000', 0.45, 1)

    return Array.from({ length: count }, (_, i) => {
        const step = count === 1 ? 0.5 : i / (count - 1)
        return mixColors(lighter, darker, step, 1)
    })
}

export const invertColor = (hex: string): string => {
    const rgba = parseColorToRgba(hex)
    if (!rgba) return hex
    return rgbaToHex({ r: 255 - rgba.r, g: 255 - rgba.g, b: 255 - rgba.b, a: rgba.a })
}