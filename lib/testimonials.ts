export type Testimonial = {
  /** Display name, as shown on their X profile. */
  name: string
  /** X handle without the @. Leave out if unknown. */
  handle?: string
  /** The reply, copied word for word. */
  quote: string
  /** Link to the original post, so anyone can check it is real. */
  url?: string
  /** Has the blue check on X. */
  verified?: boolean
  /** Optional avatar image, e.g. "/testimonials/handle.jpg" in /public. */
  avatar?: string
}

// Replies from the X community, copied word for word. Ordered so the most
// specific ones come first. The landing page section stays hidden while this
// list is empty.
export const testimonials: Testimonial[] = [
  {
    name: "Sunnatulla E",
    handle: "sntdeveloper",
    quote:
      'the Vault Code dials are backed by a real hidden input with autocomplete="one-time-code", so phone SMS autofill should still drop the code in. a lot of fancy OTP inputs lose that, nice touch',
  },
  {
    name: "Symon Baikov",
    handle: "SymonBaikov",
    verified: true,
    avatar: "/testimonials/SymonBaikov.jpg",
    quote:
      "Wow man! It looks very nice and accurate! I would love to use this visitors map in my project. Thank you for making this. is there option to contribute to your project? I always love to contribute in my free time to libraries that I’m using!",
  },
  {
    name: "Sami",
    handle: "TheXSami",
    verified: true,
    avatar: "/testimonials/TheXSami.jpg",
    quote:
      "The tear-off card caught my eye. That’d be fun for a little Easter egg in a browser game. Followed you, Shubham",
  },
  {
    name: "AYUSH",
    handle: "yushbuilds",
    verified: true,
    avatar: "/testimonials/yushbuilds.jpg",
    quote:
      "a live visitor count with the trend graph is a nice touch, seeing 310 people on the page right now makes it feel alive. lets connect, just followed you",
  },
  {
    name: "Nizm@x",
    handle: "Nizmax1",
    verified: true,
    avatar: "/testimonials/Nizmax1.jpg",
    quote:
      "components with physical weight and tactile feedback is a nice break from flat UI.. having the live playground next to the GitHub makes it easy to try before installing",
  },
  {
    name: "Juliano | Building easi.run",
    handle: "jul1anodev",
    verified: true,
    avatar: "/testimonials/jul1anodev.jpg",
    quote:
      "Tried Dial Number Input in Chrome. Page Up moved Guests from 4 to 14, then stopped at 20 on the next press. I'd put that shortcut beside the preview so keyboard users can discover it without digging into the accessibility section.",
  },
  {
    name: "Symon Baikov",
    handle: "SymonBaikov",
    verified: true,
    avatar: "/testimonials/SymonBaikov.jpg",
    quote:
      "I like your creative approach. I mean everybody can built a button but you make some crazy things like this discount coupon component. Keep it up!",
  },
  {
    name: "Atharv Golait",
    handle: "Atharv_Golait",
    verified: true,
    avatar: "/testimonials/Atharv_Golait.jpg",
    quote:
      "hey Shubham , i really like the react component . cool stuff , i'll defi use it for my website",
  },
  {
    name: "pranitttt",
    handle: "pranitttt",
    avatar: "/testimonials/pranitttt.jpg",
    quote:
      "Nice work on the components, Shubham! That card UI is clean. What stack did you use to build Relic UI? Let's connect 🤝",
  },
  {
    name: "maryam",
    handle: "mrymonx",
    verified: true,
    avatar: "/testimonials/mrymonx.jpg",
    quote: "Love the library! Starred",
  },
  {
    name: "Nishant",
    handle: "Nishanttiwaari",
    verified: true,
    avatar: "/testimonials/Nishanttiwaari.jpg",
    quote: "I loved this man ! staring it rn",
  },
  {
    name: "Elevabel Solutions",
    quote:
      "\"Interfaces that feel alive\" is exactly the right goal, most component libraries ship static blocks and leave the life to you. Starred, keep building.",
  },
  {
    name: "Shreyamishraa",
    handle: "shryexe",
    verified: true,
    avatar: "/testimonials/shryexe.jpg",
    quote: "Ohh love it",
  },
  {
    name: "Anisha🍒",
    handle: "yesheratesdogs",
    verified: true,
    avatar: "/testimonials/yesheratesdogs.jpg",
    quote: "love that you're building in public. bookmarking this",
  },
  {
    name: "TY",
    handle: "dev_TEMITAYO",
    verified: true,
    avatar: "/testimonials/dev_TEMITAYO.jpg",
    quote: "Hello, nice to meet you 👋🏾\n\nI'll check it out, pretty good stuff",
  },
]

