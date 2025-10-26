import React from 'react';
import {
    IconSquare, IconCircle, IconTriangleUp, IconHexagon, IconArrowUp, IconStar, IconCircleHalf, IconPhotoFrame,
    IconHandDrawnArrow, IconHandDrawnCircle, IconHandDrawnSwirl, IconHandDrawnBox, IconHandDrawnScribble, 
    IconHandDrawnUnderline, IconHandDrawnX, IconHandDrawnCurvedArrow, IconHandDrawnDoubleArrow, IconHandDrawnHighlight, 
    IconHandDrawnStarburst, IconHandDrawnCheckmark, IconHandDrawnExclamation, IconHandDrawnQuestion, IconHandDrawnZigzag
} from './components/Icons';
import { OverlayShape, GradientType, InstructionShape } from './types';

export const FONT_FAMILIES = [
  // --- Mạnh mẽ & Hiển thị ---
  { name: 'Anton', value: 'Anton, sans-serif' },
  { name: 'Bebas Neue', value: '"Bebas Neue", cursive' },
  { name: 'Oswald', value: 'Oswald, sans-serif' },
  { name: 'Impact', value: 'Impact, sans-serif' },
  { name: 'Bungee', value: 'Bungee, cursive' },
  { name: 'Rowdies', value: 'Rowdies, cursive' },
  { name: 'Lobster', value: 'Lobster, cursive' },

  // --- Hiện đại & Tối giản ---
  { name: 'Roboto', value: 'Roboto, sans-serif' },
  { name: 'Montserrat', value: 'Montserrat, sans-serif' },

  // --- Cổ điển & Sang trọng ---
  { name: 'Playfair Display', value: '"Playfair Display", serif' },
  { name: 'Lora', value: 'Lora, serif' },
  { name: 'Yeseva One', value: '"Yeseva One", cursive' },
  { name: 'Charm', value: 'Charm, cursive' },

  // --- Viết tay ---
  { name: 'Patrick Hand', value: '"Patrick Hand", cursive' },
  { name: 'Mali', value: 'Mali, cursive' },
  { name: 'Itim', value: 'Itim, cursive' },
  { name: 'Sriracha', value: 'Sriracha, cursive' },
  { name: 'Caveat', value: '"Caveat", cursive' },
  { name: 'Indie Flower', value: '"Indie Flower", cursive' },
  { name: 'Kalam', value: 'Kalam, cursive' },
  { name: 'Amatic SC', value: '"Amatic SC", cursive' },
  { name: 'Zeyada', value: 'Zeyada, cursive' },

  // --- Thư pháp & Bay bướm ---
  { name: 'Pacifico', value: 'Pacifico, cursive' },
  { name: 'Dancing Script', value: '"Dancing Script", cursive' },
  { name: 'Satisfy', value: 'Satisfy, cursive' },
  { name: 'Playball', value: 'Playball, cursive' },
  { name: 'Great Vibes', value: '"Great Vibes", cursive' },
  { name: 'Pinyon Script', value: '"Pinyon Script", cursive' },
  { name: 'Tangerine', value: 'Tangerine, cursive' },
  { name: 'Alex Brush', value: '"Alex Brush", cursive' },
  { name: 'Parisienne', value: 'Parisienne, cursive' },
  { name: 'Italianno', value: 'Italianno, cursive' },
  { name: 'Sacramento', value: 'Sacramento, cursive' },
  { name: 'Allura', value: 'Allura, cursive' },
];

export const OVERLAY_SHAPES = [
    { value: OverlayShape.None, name: 'Nguyên bản', Icon: IconPhotoFrame },
    { value: OverlayShape.Rectangle, name: 'Chữ nhật', Icon: IconSquare },
    { value: OverlayShape.Circle, name: 'Hình tròn', Icon: IconCircle },
    { value: OverlayShape.Triangle, name: 'Tam giác', Icon: IconTriangleUp },
    { value: OverlayShape.Hexagon, name: 'Lục giác', Icon: IconHexagon },
    { value: OverlayShape.Arrow, name: 'Mũi tên', Icon: IconArrowUp },
    { value: OverlayShape.Star, name: 'Ngôi sao', Icon: IconStar },
    { value: OverlayShape.Semicircle, name: 'Bán nguyệt', Icon: IconCircleHalf },
];

export const INSTRUCTION_SHAPES = [
    { value: InstructionShape.Arrow, name: 'Mũi tên', Icon: IconHandDrawnArrow },
    { value: InstructionShape.CurvedArrow, name: 'Mũi tên cong', Icon: IconHandDrawnCurvedArrow },
    { value: InstructionShape.DoubleArrow, name: 'Mũi tên hai đầu', Icon: IconHandDrawnDoubleArrow },
    { value: InstructionShape.Circle, name: 'Vòng tròn', Icon: IconHandDrawnCircle },
    { value: InstructionShape.Swirl, name: 'Mũi tên xoáy', Icon: IconHandDrawnSwirl },
    { value: InstructionShape.Box, name: 'Hộp', Icon: IconHandDrawnBox },
    { value: InstructionShape.Highlight, name: 'Đánh dấu', Icon: IconHandDrawnHighlight },
    { value: InstructionShape.Underline, name: 'Gạch chân', Icon: IconHandDrawnUnderline },
    { value: InstructionShape.Scribble, name: 'Nét vẽ', Icon: IconHandDrawnScribble },
    { value: InstructionShape.Zigzag, name: 'Zigzag', Icon: IconHandDrawnZigzag },
    { value: InstructionShape.Starburst, name: 'Bùng nổ', Icon: IconHandDrawnStarburst },
    { value: InstructionShape.Checkmark, name: 'Dấu kiểm', Icon: IconHandDrawnCheckmark },
    { value: InstructionShape.XMark, name: 'Dấu X', Icon: IconHandDrawnX },
    { value: InstructionShape.Exclamation, name: 'Chấm than', Icon: IconHandDrawnExclamation },
    { value: InstructionShape.Question, name: 'Chấm hỏi', Icon: IconHandDrawnQuestion },
];


export const GRADIENT_TYPES = [
    { value: GradientType.None, name: 'Màu đặc' },
    { value: GradientType.ToRight, name: 'Mờ sang phải' },
    { value: GradientType.ToLeft, name: 'Mờ sang trái' },
    { value: GradientType.ToTop, name: 'Mờ lên trên' },
    { value: GradientType.ToBottom, name: 'Mờ xuống dưới' },
];