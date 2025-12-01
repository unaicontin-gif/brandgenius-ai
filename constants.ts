import { Box, Layers, Zap, Feather, Hexagon, Circle } from 'lucide-react';

export const NICHES = [
  "Tienda General / Aún no decido",
  "Tecnología y Gadgets",
  "Vida Sostenible",
  "Moda Moderna",
  "Decoración del Hogar",
  "Belleza y Bienestar",
  "Productos Digitales"
];

export const STYLES = [
  { id: 'minimalist', label: 'Minimalista Puro', icon: Circle, desc: 'Líneas limpias, menos es más.' },
  { id: 'geometric', label: 'Geométrico', icon: Hexagon, desc: 'Formas estructuradas y patrones.' },
  { id: 'organic', label: 'Orgánico', icon: Feather, desc: 'Curvas naturales y fluidas.' },
  { id: 'tech', label: 'Tech Futurista', icon: Zap, desc: 'Elegante, neón, nítido.' },
  { id: 'abstract', label: 'Arte Abstracto', icon: Layers, desc: 'Formas conceptuales únicas.' },
  { id: 'typography', label: 'Tipográfico', icon: Box, desc: 'Enfoque en letras estilizadas.' },
];

export const COLOR_PALETTES = [
  { id: 'monochrome', label: 'Monocromo (B/N)', value: 'black and white, high contrast' },
  { id: 'vibrant', label: 'Degradados Vibrantes', value: 'bright cyan, magenta, and purple gradients' },
  { id: 'pastel', label: 'Pasteles Suaves', value: 'soft pastel pink, blue, and mint' },
  { id: 'navy-gold', label: 'Lujo Marino y Oro', value: 'deep navy blue and metallic gold' },
  { id: 'earth', label: 'Tonos Tierra', value: 'terracotta, olive green, and beige' },
  { id: 'cyberpunk', label: 'Neón Cyberpunk', value: 'neon blue, hot pink, dark background' },
];