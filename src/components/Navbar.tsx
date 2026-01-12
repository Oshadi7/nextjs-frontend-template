import { siteConfig } from "../config/site";
import { designTokens } from "../config/design";

export default function Navbar() {
  return (
    <nav
      className={`
        ${siteConfig.navbar.fullWidth ? "w-300" : "max-w-6xl mx-auto"}
        ${siteConfig.navbar.height}
        ${siteConfig.navbar.position === "fixed" ? "fixed top-6" : "sticky top-0"}
        glass
        ${designTokens.blur.md}
        ${designTokens.radius.md}
      `}
    >
    </nav>
  );
}
