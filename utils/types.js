/**
 * @typedef {'Home' | 'Services' | 'Projects' | 'About' | 'Blog' | 'Contact' | 'FAQ' | 'Testimonials'} Page
 */

/**
 * @typedef {Object} Service
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string[]} benefits
 * @property {Array<{question: string, answer: string}>} faq
 * @property {string} imageUrl
 */

/**
 * @typedef {Object} Project
 * @property {string} id
 * @property {string} title
 * @property {string} category
 * @property {string} description
 * @property {string[]} images
 * @property {string} coverImage
 */

/**
 * @typedef {Object} Comment
 * @property {number} id
 * @property {string} author
 * @property {string} text
 * @property {string} timestamp
 * @property {Comment[]} [replies]
 */

/**
 * @typedef {Object} BlogPost
 * @property {string} id
 * @property {string} title
 * @property {string} category
 * @property {string} author
 * @property {string} date
 * @property {string} excerpt
 * @property {string} content
 * @property {string} imageUrl
 * @property {Comment[]} comments
 */

/**
 * @typedef {Object} Testimonial
 * @property {string} id
 * @property {string} author
 * @property {string} company
 * @property {string} quote
 */

/**
 * @typedef {Object} FAQItem
 * @property {string} id
 * @property {string} question
 * @property {string} answer
 */

/**
 * @typedef {Object} TimelineEvent
 * @property {string} year
 * @property {string} title
 * @property {string} description
 */

export {};
