export type AspectRatio = '16:9' | '9:16';

export enum OverlayShape {
    None = 'none',
    Rectangle = 'rectangle',
    Circle = 'circle',
    Triangle = 'triangle',
    Hexagon = 'hexagon',
    Arrow = 'arrow',
    Star = 'star',
    Semicircle = 'semicircle',
}

export enum InstructionShape {
    Arrow = 'arrow',
    Circle = 'circle',
    Swirl = 'swirl',
    Box = 'box',
    Scribble = 'scribble',
    Underline = 'underline',
    XMark = 'x-mark',
    CurvedArrow = 'curved-arrow',
    DoubleArrow = 'double-arrow',
    Highlight = 'highlight',
    Starburst = 'starburst',
    Checkmark = 'checkmark',
    Exclamation = 'exclamation',
    Question = 'question',
    Zigzag = 'zigzag',
}

export enum GradientType {
    None = 'none',
    ToRight = 'to-right',
    ToLeft = 'to-left',
    ToTop = 'to-top',
    ToBottom = 'to-bottom',
}

export interface StrokeData {
    enabled: boolean;
    color: string;
    width: number;
}

export interface TextLayerData {
    id: string;
    type: 'text';
    text: string;
    color: string;
    fontSize: number;
    fontFamily: string;
    fontWeight: number;
    opacity: number;
    x: number;
    y: number;
    stroke: StrokeData;
}

export interface OverlayLayerData {
    id: string;
    type: 'overlay';
    shape: OverlayShape;
    color: string;
    gradientType: GradientType;
    opacity: number;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
}

export interface ImageLayerData {
    id: string;
    type: 'image';
    imageUrl: string | null;
    prompt: string;
    clipShape: OverlayShape;
    stroke: StrokeData;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    generationBackground: string; // 'transparent' or hex color
    background?: {
        enabled: boolean;
        color: string;
    };
}

export interface InstructionLayerData {
    id: string;
    type: 'instruction';
    shape: InstructionShape;
    color: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    opacity: number;
    strokeWidth: number;
    flipHorizontal: boolean;
    flipVertical: boolean;
}


export type CanvasLayerData = TextLayerData | OverlayLayerData | ImageLayerData | InstructionLayerData;