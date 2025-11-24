SwiftMovers Delhi — Netlify-ready static site
Files included:
- index.html (Netlify Forms enabled)
- styles.css
- script.js
- Screenshot_20251124_114612_YouTube.jpg (copied into project if found)
- _redirects (routes /thank-you to index.html)
- netlify.toml (optional config)
- README.txt (this file)

What I updated for you:
- Inserted your phone: +91 9315011392 and email: pankaj.verma.369339@gmail.com into the site.
- Netlify Forms configured (form name: 'quote'). Submissions will appear in Netlify dashboard for your site.
- A small thank-you section is shown when Netlify redirects to /thank-you after form submit.
- Basic client-side validation and mobile menu JS is included in script.js.
- SEO: meta description added. For better SEO later, see the SEO section below.

Important: Place your hero image file into this folder with name:
  Screenshot_20251124_114612_YouTube.jpg
so index.html can load it with <img src="./Screenshot_20251124_114612_YouTube.jpg">.
Alternatively upload the image to Netlify and replace the src with the hosted URL.

How to deploy (quick):
1) Prepare a git repo with these files and push to GitHub.
2) Connect the GitHub repo to Netlify (New site from Git). Set the build settings to default (no build command, publish directory = root) since this is static.
3) Deploy. Netlify will publish the site at a random subdomain; you can add a custom domain later.
4) Test the form by submitting — go to Netlify dashboard → Sites → Your site → Forms to see submissions.

Email notifications (deliver form entries to your Gmail):
Option A (recommended): Use Zapier to forward Netlify form submissions to Gmail.
- Create a Zap: Trigger app = Netlify Forms (new form submission) → Action = Gmail (send email)
- Map the form fields to the email body. Use your Gmail address: pankaj.verma.369339@gmail.com

Option B: Use Formspree (send submissions directly to your email) — you'll need to replace the form with Formspree endpoint if you choose that route.

SEO tips (short):
- Use descriptive titles and meta descriptions for each page. Add unique H1 tags.
- Create separate landing pages for high-value localities (e.g., /movers-dwarka.html) for local SEO.
- Add structured data (JSON-LD) for LocalBusiness later.
- Create a sitemap.xml and submit to Google Search Console.
- Use small, optimized images (WebP), and set alt attributes on images.

If you want, I can:
- Create separate HTML pages for Dwarka / Palam / Uttam Nagar (multi-page). (Yes/No)
- Create a GitHub-ready repo and push (I can provide a ZIP to upload). (Yes/No)
- Prepare Zapier step-by-step screenshots and mapping. (Yes/No)

Contact info I used:
Name: Pankaj Verma
Phone: +91 9315011392
Email: pankaj.verma.369339@gmail.com
