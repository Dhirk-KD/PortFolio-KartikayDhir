KARTIKAY DHIR - PORTFOLIO WEBSITE, LINUX STYLE (plain HTML, ready for GitHub Pages)
===================================================================

UPDATE THE LIVE SITE
1. Open your repository on GitHub and choose Add file > Upload files.
2. Drag in everything INSIDE this folder (not the folder itself), so index.html stays at the top level.
3. Press Commit changes. Files with the same name are replaced.
4. Delete contact.html on GitHub if it is still there (open the file > ... menu > Delete file).
5. Wait a minute or two, then refresh the site with Ctrl+F5.

FILES
index.html       home: intro, top 3 projects, whoami (about), skills, certifications, small terminal, resume pop-up
experience.html  timeline of jobs (copy a <li class="t-item"> block to add one)
projects.html    5 project cards with filter buttons: Networking, Network Administration, Databases.
                 Each card links to its case-study page and its PDF report.
css/style.css    all styling      js/main.js  menu, dark mode, project search and filters, diagram zoom, topology, terminal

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
2. In projects.html, copy an <article class="p-card"> card and point its links at
   the new page and PDF.
3. Set data-cat on the card to networking, netadmin or db so the filter buttons find it,
   and update the count on the "All (n)" button.
4. The home page shows the top 3 projects. To feature the new one, swap its card into index.html.
5. Update the "Previous project" / "Next project" links at the bottom of the neighbouring pages.
Diagrams: about 1600 px wide JPGs in images/projects/. No page pictures of the PDF are needed.

DARK MODE
The moon/sun button in the menu switches dark mode and the browser remembers the choice.
With no saved choice the site opens in dark mode. All colours are at the top of css/style.css:
":root" holds the light colours and "html.dark" the dark ones.
The menu bar, terminal windows and network demo stay dark in both modes.

TERMINAL (bottom of the home page)
The commands and their answers are in the TERM list near the end of js/main.js.

THINGS TO EDIT
- Email and LinkedIn: they are in the footer of every page (and the home page); search all
  .html files for the old value and replace it.
- Resume: replace resume/Kartikay-Dhir-Resume.pdf and the page pictures in images/resume/.
- Menu and footer are repeated in each page (including projects/*.html), so change them in every .html file.

TEST ON YOUR PC: double-click index.html.
