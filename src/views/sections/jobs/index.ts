import type { Locale } from '@/i18n'
import type { Job } from '@/types'
import en from './en'
import ptBR from './pt-BR'

const jobsByLocale: Record<Locale, Array<Job>> = { en, 'pt-BR': ptBR }

// Ano do primeiro cargo como desenvolvedor. Os anos de experiência do site
// são o ano atual menos este, para não ficarem desatualizados
const CAREER_START_YEAR = 2014

export function experienceYears(today: Date = new Date()): number {
  return today.getFullYear() - CAREER_START_YEAR
}

export function getJobs(locale: string): Array<Job> {
  return jobsByLocale[locale as Locale] ?? en
}
