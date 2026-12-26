"use client"

import MorphGallery from "@/components/ui/morph-gallery"

const ITEMS = [
  {
    src: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=1600&q=85",
    thumb: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=200&h=120&q=80",
    alt: "Premium assorted dry fruits and nuts in artisan ceramic bowls",
  },
  {
    src: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1600&q=85",
    thumb: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=200&h=120&q=80",
    alt: "Handcrafted festive dry fruits luxury gift box with ribbon",
  },
  {
    src: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=1600&q=85",
    thumb: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=200&h=120&q=80",
    alt: "Superfood energy trail mix with raw nuts and dried berries",
  },
  {
    src: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=1600&q=85",
    thumb: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=200&h=120&q=80",
    alt: "Fresh harvest California raw supreme almonds",
  },
  {
    src: "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?auto=format&fit=crop&w=1600&q=85",
    thumb: "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?auto=format&fit=crop&w=200&h=120&q=80",
    alt: "Crisp Chilean walnut halves in rustic setting",
  },
  {
    src: "https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=1600&q=85",
    thumb: "https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=200&h=120&q=80",
    alt: "Raw organic chia and pumpkin seeds superfood blend",
  },
]

export default function Demo() {
  // w-full is load-bearing: 21st centres every demo inside a
  // `flex justify-center items-center` wrapper, and a flex item left at
  // width:auto shrinks to fit its contents — which, with a child asking for
  // 100%, resolves to 0px wide.
  return (
    <div className="relative w-full">
      <MorphGallery items={ITEMS} autoplay={4500} height="70vh" />
    </div>
  )
}
