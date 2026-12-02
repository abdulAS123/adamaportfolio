Portfolio site — static files, no build step. Upload the whole folder to Netlify, Vercel, GitHub Pages or Cloudflare Pages.

Before you publish
1. Social previews: replace __SITE__ with your live address, e.g.
   sed -i 's#__SITE__#https://yourname.netlify.app#g' *.html
2. CV: add cv.pdf to this folder, then switch the "Request CV" links:
   sed -i 's#mailto:shabduladama@gmail.com?subject=CV%20request#cv.pdf#g' *.html
   (then rename the label "Request my CV" / "Request CV" to "Download CV")
3. Placeholders still to fill (amber dashed text): grep -n 'class="td"' *.html

Screenshots: the project covers are stylised illustrations. To use a real screenshot, replace the <svg class="art"> inside the .shot div with
<img src="images/name.png" alt="describe the screen">.
Theme: visitors can switch light/dark; the choice is remembered in their browser.

Live links
Each project page has a live panel (the browser frame under the details row). To switch it on, set the link on that page:
   <div class="live rv" id="live" data-url="https://your-app.com" ...>
Empty data-url shows a calm "link coming soon" state. Once filled in, the panel shows the address, pings the site from the visitor's browser (green dot + response time), opens it in a new tab, and can load it inside the frame with a desktop/phone toggle. Sites that forbid embedding stay blank in the frame, and the "Open" button still works.
Tip: the Hospital, Stockwell and Event Ticketing pages also mention "Live link" in the text, so remove those amber placeholders once you add real URLs.

Screenshots
Drop PNGs into images/ named after each page (see images/README.txt). They replace the illustrations on the project page and its card automatically; missing files are ignored.
