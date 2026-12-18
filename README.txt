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
projects.html    5 project cards with filter buttons: Networking, Network Administration, Databases.
                 Each card links to its case-study page and its PDF report.
contact.html     contact form (sent by Formspree) plus email and LinkedIn links
css/style.css    all styling      js/main.js  menu, resume pop-up, 3D tilt, project filters, contact form

images/logos/    company and school logos (bell, bestbuy, popeyes, fiveguys, durham)
images/certs/    award and training certificates
images/resume/   resume page pictures shown in the pop-up
images/projects/ project diagrams used on the cards and case-study pages:
                   vpn-topology.jpg                                  Secure Site-to-Site IPsec VPN
                   voip-physical.jpg, voip-voice.jpg, voip-virtual.jpg, voip-waveform.jpg   Multi-Branch VoIP
                   adx-topology.jpg, adx-mailflow.jpg                Multi-Site AD and Exchange
                   vet-er-diagram.jpg                                VetClinicDB
                   network-topology.jpg                              Windows Server AD Lab
projects/        one case-study page and one PDF report per project:
                   ipsec-vpn.html               Secure-Site-to-Site-IPsec-VPN-Report.pdf
                   multi-branch-voip.html       Multi-Branch-VoIP-Network-Report.pdf
                   multi-site-ad-exchange.html  Multi-Site-AD-Exchange-Project.pdf
                   vetclinicdb.html             VetClinicDB-Project-Report.pdf
                   active-directory-lab.html    Windows-Server-2022-AD-Project.pdf
resume/          Kartikay-Dhir-Resume.pdf

ADD A PROJECT
1. Copy a page in projects/ (for example ipsec-vpn.html), rename it, and change the text,
   tables and diagram names. Put the PDF report next to it in projects/.
2. In projects.html, copy an <article class="job-card p-card"> card and point its links at
   the new page and PDF.
3. Set data-cat on the card to networking, netadmin or db so the filter buttons find it,
   and update the count on the "All (n)" button.
4. Update the "Previous project" / "Next project" links at the bottom of the neighbouring pages.
Diagrams: about 1600 px wide JPGs in images/projects/. No page pictures of the PDF are needed.

CONTACT FORM
The form is not connected yet. Create a free form at formspree.io, then in contact.html replace
YOUR_FORM_ID in action="https://formspree.io/f/YOUR_FORM_ID" with your form id.
js/main.js checks the fields and sends the message without leaving the page.

THINGS TO EDIT
- Email and LinkedIn: search all .html files for the old value and replace it.
- Resume: replace resume/Kartikay-Dhir-Resume.pdf and the page pictures in images/resume/.
- Menu and footer are repeated in each page (including projects/*.html), so change them in every .html file.

TEST ON YOUR PC: double-click index.html.
