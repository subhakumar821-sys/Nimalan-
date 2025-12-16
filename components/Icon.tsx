import React from 'react';
import { Camera, Smile, Box, Home, Sparkles, Youtube, LayoutTemplate, Image, Download, RefreshCw, Wand2, Settings2, CheckCircle2 } from 'lucide-react';

export const Icons: Record<string, React.FC<any>> = {
  Camera,
  Smile,
  Box,
  Home,
  Sparkles,
  Youtube,
  LayoutTemplate,
  Image,
  Download,
  RefreshCw,
  Wand2,
  Settings2,
  CheckCircle2
};

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 24, className }) => {
  const IconComponent = Icons[name] || Icons.Image;
  return <IconComponent size={size} className={className} />;
};
