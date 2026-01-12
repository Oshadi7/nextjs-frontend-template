export const siteConfig = {
  brand: {
    name: "Your Name",
    logoText: "YN",
  },

  colors: {
    primary: "#6366F1",
    secondary: "#22D3EE",
    background: "#020617",
    text: "#FFFFFF",
    glassOpacity: 0.12,
  },

  fonts: {
    heading: "font-sans",
    body: "font-sans",
  },

  layout: {
    containerWidth: "max-w-6xl",
    sectionPadding: "py-24",
    radius: "rounded-2xl",
  },

  navbar: {
    enabled: true,
    fullWidth: true,
    height: "h-16",
    position: "fixed", // fixed | sticky
    blur: true,
  },

  hero: {
    alignment: "left", // left | center | right
    showBackground: true,
    backgroundType: "image", // image | gradient | video
    overlayOpacity: 0.5,
    glassCard: true,
  },

  animation: {
    enabled: true,
    type: "gsap", // gsap | none
    duration: 0.8,
    stagger: 0.15,
  },

  sections: {
    order: ["hero", "about", "skills", "projects", "contact"],
    enabled: {
      about: true,
      skills: true,
      projects: true,
      contact: true,
    },
  },
};
