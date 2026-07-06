import { z } from 'zod';
export const schemas = {
  home: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subheadline": z.string(),
      "photographyHiatus": z.string(),
      "body": z.string(),
      "ctaPrimary": z.string(),
      "ctaSecondary": z.string(),
      "socialProof": z.string()
    }),
    "about": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "cards": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "body": z.string(),
        "readMore": z.string()
      })),
      "tags": z.array(z.string())
    }),
    "portfolioCta": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "btn1": z.string(),
      "btn2": z.string(),
      "hiatus": z.string()
    }),
    "quote": z.object({
      "text": z.string(),
      "attribution": z.string()
    })
  }),
  contact: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "subtext": z.string()
    }),
    "form": z.object({
      "namePlaceholder": z.string(),
      "emailPlaceholder": z.string(),
      "subjectPlaceholder": z.string(),
      "messagePlaceholder": z.string(),
      "submitLabel": z.string(),
      "successMessage": z.string(),
      "errorMessage": z.string()
    }),
    "social": z.object({
      "heading": z.string(),
      "links": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "url": z.string()
      }))
    })
  }),
  personal_life: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "intro": z.string()
    }),
    "interests": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "cards": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "body": z.string(),
        "linkText": z.string(),
        "linkHref": z.string()
      }))
    }),
    "closing": z.object({
      "body": z.string()
    }),
    "recognitions": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "year": z.string(),
        "issuer": z.string(),
        "description": z.string(),
        "linkText": z.string(),
        "linkHref": z.string()
      }))
    }),
    "cta": z.object({
      "heading": z.string(),
      "body": z.string(),
      "buttonLabel": z.string(),
      "buttonHref": z.string()
    })
  }),
  education: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "heading": z.string()
    }),
    "degrees": z.array(z.object({
      "id": z.string(),
      "heading": z.string(),
      "institution": z.string(),
      "status": z.string(),
      "statusType": z.string(),
      "body": z.string(),
      "notableProject": z.string()
    })),
    "certifications": z.object({
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "obtained": z.string()
      }))
    }),
    "highlights": z.object({
      "heading": z.string(),
      "cards": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "body": z.string()
      }))
    }),
    "quote": z.object({
      "text": z.string(),
      "attribution": z.string()
    }),
    "cta": z.object({
      "label": z.string(),
      "href": z.string()
    })
  }),
  work_experience: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "heading": z.string()
    }),
    "jobs": z.array(z.object({
      "id": z.string(),
      "title": z.string(),
      "company": z.string(),
      "location": z.string(),
      "startDate": z.string(),
      "endDate": z.string(),
      "isCurrent": z.boolean(),
      "description": z.string(),
      "uniqueExperience": z.string(),
      "achievements": z.string(),
      "previousRoles": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "dates": z.string()
      }))
    })),
    "quote": z.object({
      "text": z.string(),
      "attribution": z.string()
    }),
    "skills": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "categories": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "items": z.array(z.string())
      }))
    }),
    "cta": z.object({
      "label": z.string(),
      "href": z.string()
    })
  }),
  photography_portfolio: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "subheading": z.string(),
      "location": z.string(),
      "cta": z.string(),
      "hiatus": z.string()
    }),
    "albums": z.array(z.object({
      "id": z.string(),
      "title": z.string(),
      "slot": z.string()
    })),
    "closing": z.object({
      "text": z.string(),
      "cta": z.string()
    })
  }),
  coding_portfolio: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "heading": z.string()
    }),
    "projects": z.array(z.object({
      "id": z.string(),
      "title": z.string(),
      "description": z.string(),
      "href": z.string(),
      "buttonLabel": z.string(),
      "disabled": z.boolean()
    })),
    "links": z.object({
      "heading": z.string(),
      "github": z.object({
        "label": z.string(),
        "href": z.string()
      }),
      "linkedin": z.object({
        "label": z.string(),
        "href": z.string()
      })
    })
  }),
  blog_posts: z.array(z.object({
    "id": z.string(),
    "slug": z.string(),
    "title": z.string(),
    "date": z.string(),
    "isoDate": z.string(),
    "category": z.string(),
    "excerpt": z.string(),
    "body": z.string()
  })),
  book_shoot: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "subheading": z.string(),
      "location": z.string(),
      "hiatusNotice": z.string()
    }),
    "form": z.object({
      "namePlaceholder": z.string(),
      "emailPlaceholder": z.string(),
      "phonePlaceholder": z.string(),
      "shootTypePlaceholder": z.string(),
      "locationPlaceholder": z.string(),
      "notesPlaceholder": z.string(),
      "submitLabel": z.string(),
      "sendingLabel": z.string(),
      "errorMessage": z.string()
    }),
    "success": z.object({
      "heading": z.string(),
      "body": z.string()
    })
  })
};
export type Schemas = typeof schemas;