import type { TextLink } from '../components/LinkedText'

export interface Project {
  title: string
  description: string
  repoUrl: string
  demoUrl?: string
  tryUrl?: string
  /** Phrases inside `description` that become anchors (first match wins). */
  links?: readonly TextLink[]
}

/** Research and user-facing apps */
export const projectsApps: Project[] = [
  {
    title: 'Concealed prompt injection: a base-rate study',
    description:
      'Concealment is a property of a page, not a signal of an attack. In an exploratory, non-pre-registered rendering of 553 job postings, 58.8% (325 of 553) hide text from a sighted reader. All of it is UI state and accessibility labels, and none of the 149 distinct hidden strings carried an instruction. The pre-registered frame of 290 crawled pages found the same pattern in invisible characters: 11.7% carried them. All 34 candidates were read end to end. None carried an instruction (0/34, 8.4% one-sided 95% upper bound). The benign-mechanism signature was used only to triage, not to adjudicate, and the full 290-page instruction rate was not measured. Detector recall was 18.8% end to end, which puts the bound on concealed instructions at 2.9% rather than the 0.5% a perfect classifier implies. A positive control against InjecAgent and BIPIA payloads confirmed the harness catches encoded payloads on the channels it models (5/5 on four channels, 30/30 in the tag-chars channel). On the realistic InjecAgent shape (verbatim, buried tool response) it missed 30 of 30. It misses visible ones.',
    links: [
      {
        text: '58.8% (325 of 553) hide text from a sighted reader',
        url: 'https://github.com/DiegoFleitas/prompt-injection-base-rate/blob/main/results/render-2026-11-10.md',
      },
      {
        text: '11.7%',
        url: 'https://github.com/DiegoFleitas/prompt-injection-base-rate/blob/main/results/preliminary-2026-10-26.md',
      },
      {
        text: 'positive control against InjecAgent and BIPIA payloads',
        url: 'https://github.com/DiegoFleitas/prompt-injection-base-rate/blob/main/results/sensitivity-report.md',
      },
    ],
    repoUrl: 'https://github.com/DiegoFleitas/prompt-injection-base-rate',
  },
  {
    title: 'Lemon Juice (archived)',
    description:
      'A Firefox and Chrome extension that revealed hidden text and flagged prompt-injection payload shapes on a page. It works as described. The study above found concealment common but benign. On the 34 candidates that carried an invisible code point, none carried an instruction (0/34, 8.4% one-sided 95% upper bound). The channel it watched was noise. The instruction channel was tested only on those 34 candidates, not on all 290 pages. That the instruction was the one that mattered remains a hypothesis, not a finding. I keep it public for the limitations list, the attack-pattern corpus and the evaluation harness.',
    repoUrl: 'https://github.com/DiegoFleitas/lemon-juice',
  },
]
