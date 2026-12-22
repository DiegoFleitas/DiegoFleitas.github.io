export const aboutSummary =
  "I've worked on production systems for seven years, mostly in the backend, full stack when the work called for it. Lately I've been evaluating small language models and studying indirect prompt injection. Most recently I ran a pre-registered study of how often crawled text carries an invisible code point: 34 of 290, 11.7%. It measured code-point concealment, not concealed instructions; the instruction channel was not measured."

/**
 * Phrases inside `aboutSummary` that link out. First match wins; the phrase
 * disappears from the plain text and comes back as an anchor.
 */
export const aboutLinks = [
  {
    text: 'pre-registered study',
    url: '#projects',
  },
] as const
