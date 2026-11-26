export interface Statistic {
  id: string
  label: string
  value: number
  suffix?: string
  icon: string
  color: string
}

export const statistics: Statistic[] = [
  {
    id: 'projects',
    label: 'Projects Completed',
    value: 23,
    suffix: '+',
    icon: 'code',
    color: 'from-neutral-500 to-neutral-300',
  },
  {
    id: 'certificates',
    label: 'Certificates Earned',
    value: 11,
    suffix: '+',
    icon: 'award',
    color: 'from-neutral-700 to-neutral-400',
  },
  {
    id: 'github',
    label: 'GitHub Repositories',
    value: 30,
    suffix: '+',
    icon: 'github',
    color: 'from-neutral-600 to-neutral-300',
  },
  {
    id: 'commits',
    label: 'Total Commits',
    value: 0,
    suffix: '+',
    icon: 'git-commit',
    color: 'from-neutral-800 to-neutral-500',
  },
  {
    id: 'tech-learned',
    label: 'Technologies Learned',
    value: 10,
    suffix: '+',
    icon: 'cpu',
    color: 'from-neutral-700 to-neutral-500',
  },
  {
    id: 'years',
    label: 'Years of Learning',
    value: 4,
    suffix: '+',
    icon: 'calendar',
    color: 'from-neutral-500 to-neutral-200',
  },
]
