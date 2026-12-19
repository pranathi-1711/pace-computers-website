import {
  Terminal,
  Coffee,
  Code2,
  Database,
  Monitor,
  GraduationCap,
  BarChart3,
  Calculator,
  BookOpen,
  Laptop,
  Award,
  Layers,
  Cpu,
  FileSpreadsheet,
} from 'lucide-react';

const ICON_MAP = {
  Terminal,
  Coffee,
  Code2,
  Database,
  Monitor,
  GraduationCap,
  BarChart3,
  Calculator,
  BookOpen,
  Laptop,
  Award,
  Layers,
  Cpu,
  FileSpreadsheet,
};

/**
 * Resolves a Lucide icon name from CMS JSON to the corresponding React component.
 * Falls back safely to BookOpen.
 */
export function getCourseIcon(name) {
  return ICON_MAP[name] || BookOpen;
}
