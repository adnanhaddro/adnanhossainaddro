# ADDRO® — Personal Portfolio

A monochromatic, editorial single-page portfolio for Adnan Hossain Addro.

## Stack
- Semantic HTML5
- Tailwind CSS utility stylesheet (CDN) + custom CSS
- Vanilla JavaScript
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Google Fonts: Space Grotesk, Inter, JetBrains Mono

## Run locally
Open `index.html` in a browser, or serve the folder with a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing
1. Replace `your-domain.com` in the canonical URL and add a real Open Graph image.
2. Replace `your.email@example.com` and the LinkedIn/GitHub placeholders.
3. Add actual project details, screenshots, live URLs, and repository URLs in the Selected Work section.
4. Connect the contact form to a real backend or email provider. It currently validates input but deliberately does not send messages.
5. Add a real portrait only if desired; no generated or stock portrait is included.
6. Verify all personal details and dates.

## Notes
- The project section is intentionally marked as pending because project details were not supplied.
- No fake achievements, testimonials, project claims, or social profiles are included.
- Reduced-motion preferences are respected, and the mobile navigation is keyboard closable with Escape.
- Third-party scripts and fonts are loaded from CDNs; self-host them if you need a fully offline or stricter production setup.
