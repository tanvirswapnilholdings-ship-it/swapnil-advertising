import { defineCollection, z } from 'astro:content';

const site = defineCollection({
  type: 'data',
  schema: z.object({
    brand: z.object({
      name: z.string(),
      tagline: z.string(),
      descriptor: z.string(),
    }),
    contact: z.object({
      email: z.string().email(),
      phone: z.string(),
      whatsapp: z.string().url().optional().or(z.string().startsWith('{{')),
      address: z.object({
        street: z.string(),
        area: z.string(),
        city: z.string(),
        country: z.string(),
      }),
      hours: z.string(),
    }),
    social: z.object({
      facebook: z.string().url().optional().or(z.string().startsWith('{{')),
      instagram: z.string().url().optional().or(z.string().startsWith('{{')),
      linkedin: z.string().url().optional().or(z.string().startsWith('{{')),
      youtube: z.string().url().optional().or(z.string().startsWith('{{')),
    }),
    services: z.array(z.object({
      id: z.string(),
      name: z.string(),
      short: z.string(),
      icon: z.string(),
    })),
    packages: z.object({
      seo: z.object({
        name: z.string(),
        plans: z.array(z.object({
          id: z.string(),
          name: z.string(),
          priceBdt: z.number(),
          priceUsd: z.number(),
          featured: z.boolean(),
          features: z.array(z.string()),
        })),
      }),
      smm: z.object({
        name: z.string(),
        plans: z.array(z.object({
          id: z.string(),
          name: z.string(),
          priceBdt: z.number(),
          priceUsd: z.number(),
          featured: z.boolean(),
          features: z.array(z.string()),
        })),
      }),
      content: z.object({
        name: z.string(),
        plans: z.array(z.object({
          id: z.string(),
          name: z.string(),
          priceBdt: z.number(),
          priceUsd: z.number(),
          featured: z.boolean(),
          features: z.array(z.string()),
        })),
      }),
    }),
    process: z.array(z.object({
      number: z.string(),
      title: z.string(),
      description: z.string(),
    })),
    trustPoints: z.array(z.string()),
    stats: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })),
    faqs: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })),
    whyUs: z.object({
      items: z.array(z.string()),
    }).optional(),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.date(),
    category: z.string(),
    author: z.string(),
    authorImage: z.string().optional(),
    readTime: z.number(),
    draft: z.boolean().default(false),
  }),
});

const portfolio = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    client: z.string(),
    industry: z.string(),
    services: z.array(z.string()),
    year: z.number(),
    coverImage: z.string(),
    coverAlt: z.string(),
    gallery: z.array(z.string()).optional(),
    results: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).optional(),
    testimonial: z.object({
      quote: z.string(),
      author: z.string(),
      role: z.string(),
    }).optional(),
  }),
});

export const collections = { site, blog, portfolio };