import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Helper padrão do shadcn — usado pelos componentes vindos do registro @spell. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
