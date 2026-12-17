KARTIKAY DHIR - RESUME WEBSITE (plain HTML, ready for GitHub Pages)
===================================================================

PUT IT ON GITHUB PAGES
1. Create a new GitHub repository (public).
2. Upload everything in this folder (index.html must be at the top level).
3. Repo Settings > Pages > Deploy from a branch > main > / (root) > Save.
4. After a minute the site is live at https://YOUR-USERNAME.github.io/REPO-NAME/
   (Name the repo YOUR-USERNAME.github.io for the shorter address.)
5. LinkedIn: Contact info > Website > paste the address.

FILES
index.html       home: hero, about, education, skills (9 cards), certifications, resume pop-up
experience.html  timeline of jobs (copy a <li class="t-item"> block to add one)
projects.html    5 projects with filter buttons: Networking, Network Administration, Databases.
                 Each project = one card + a details pop-up + a media pop-up + a topology pop-up.
contact.html     contact form (sent by Formspree) plus email and LinkedIn links
css/style.css    all styling      js/main.js  menu, pop-ups, 3D tilt, project filters, contact form

images/logos/    company and school logos (bell, bestbuy, popeyes, fiveguys, durham)
images/certs/    award and training certificates
images/resume/   resume page pictures shown in the pop-up
images/projects/ project topologies and report page pictures:
                   vpn-topology.jpg, vpn-page-01..48.jpg            Secure Site-to-Site IPsec VPN
                   voip-physical.jpg, voip-voice.jpg, voip-virtual.jpg,
                   voip-waveform.jpg, voip-page-01..58.jpg          Multi-Branch VoIP Network
                   adx-topology.jpg, adx-mailflow.jpg, adx-page-01..55.jpg   Multi-Site AD and Exchange
                   vet-er-diagram.jpg, vet-page-01..15.jpg          VetClinicDB
                   network-topology.jpg, ad-lab-page-01..17.jpg     Windows Server AD Lab
projects/        project PDFs (download links)
resume/          Kartikay-Dhir-Resume.pdf

ADD A PROJECT
1. In projects.html, copy an <article class="job-card p-card"> card and its <dialog> blocks
   (details, media, topology) and change the ids, text and pictures.
2. Set data-cat on the card to networking, netadmin or db so the filter buttons find it,
   and update the count on the "All (n)" button.
3. Make page pictures of a PDF report 850 px wide (for example: pdftoppm -jpeg -scale-to-x 850 -scale-to-y -1 report.pdf name-page).

CONTACT FORM
The form is not connected yet. Create a free form at formspree.io, then in contact.html replace
YOUR_FORM_ID in action="https://formspree.io/f/YOUR_FORM_ID" with your form id.
js/main.js checks the fields and sends the message without leaving the page.

THINGS TO EDIT
- Email and LinkedIn: search all .html files for the old value and replace it.
- Resume: replace resume/Kartikay-Dhir-Resume.pdf and the page pictures in images/resume/.
- Menu and footer are repeated in each page, so change them in every .html file.

TEST ON YOUR PC: double-click index.html.
