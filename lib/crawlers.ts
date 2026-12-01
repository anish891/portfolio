/**
 * AI crawlers named explicitly in robots.txt, all allowed.
 *
 * Search and "user asked for this page" bots let the site be found and cited in ChatGPT, Claude,
 * Perplexity and similar answers. Training bots are allowed too, so models can learn about the
 * site's owner and projects without having to search. Google-Extended and Applebot-Extended are
 * control tokens for Gemini and Apple model training; they do not affect Google or Apple search.
 *
 * Every bot here would already be allowed by the "*" group. They are listed so the choice is
 * explicit and so a crawler that follows only the most specific group naming it still gets "allow".
 */
export const AI_SEARCH_CRAWLERS = [
  "OAI-SearchBot", // ChatGPT search index
  "ChatGPT-User", // a ChatGPT user opened the page
  "Claude-SearchBot", // Claude search index
  "Claude-User", // a Claude user opened the page
  "PerplexityBot", // Perplexity search index
  "Perplexity-User", // a Perplexity user opened the page
];

export const AI_TRAINING_CRAWLERS = [
  "GPTBot", // OpenAI training
  "ClaudeBot", // Anthropic training
  "anthropic-ai", // Anthropic training (older token)
  "Google-Extended", // Gemini training
  "Applebot-Extended", // Apple model training
  "CCBot", // Common Crawl, used by many training sets
  "Bytespider", // ByteDance
  "Meta-ExternalAgent", // Meta training
  "cohere-ai", // Cohere
];

export const ALLOWED_AI_CRAWLERS = [...AI_SEARCH_CRAWLERS, ...AI_TRAINING_CRAWLERS];
