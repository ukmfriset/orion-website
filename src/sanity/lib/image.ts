import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

// CMS image objects retain Sanity asset references, crop, hotspot and alt text.
export type CmsImage = Extract<SanityImageSource, { asset?: unknown }> & { alt?: string }
