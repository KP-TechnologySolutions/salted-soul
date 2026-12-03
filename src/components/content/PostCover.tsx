// Seasoned blog cover. Uses the responsive AVIF/WebP ladder from
// scripts/derive-images.mjs when the post's coverImage has one, so phones
// download a ~30KB card instead of the full-size original. Falls back to the
// original file for a new post until its cover is added to the script.
import React from 'react'
import Picture, { type PictureKey } from '@/components/ui/Picture'

const COVERS: Record<string, PictureKey> = {
  '/our-story-sunset.webp': 'cover-sunset',
  '/saltedsoulhero.webp': 'cover-hero',
  '/lifestyle/charleston-lifestyle-1.png': 'cover-quiet-places',
  '/salted-soul-hats-charleston.webp': 'hats-lineup',
}

type Props = { src: string; alt: string; sizes: string; className: string; priority?: boolean }

export default function PostCover({ src, alt, sizes, className, priority }: Props) {
  const key = COVERS[src]
  if (key) return <Picture name={key} alt={alt} sizes={sizes} className={className} priority={priority} />
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} loading={priority ? 'eager' : 'lazy'} decoding="async" />
  )
}
