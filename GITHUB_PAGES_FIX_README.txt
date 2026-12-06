CLEANING SUBCONTRACTS — GITHUB PAGES PATH FIX

This version fixes the project-site path issue for: https://hirenprajapati84.github.io/subcontract/

WHAT WAS FIXED
- Rewrote root-relative internal links to work from the /subcontract/ project path.
- Rewrote CSS and JavaScript asset paths so they load from /subcontract/assets/.
- Rewrote nested-page links so location, service and resource pages navigate correctly.
- Changed the logo monogram from A to C.

DEPLOY
1. Download and extract this ZIP.
2. Open the GitHub repository that publishes hirenprajapati84.github.io/subcontract/.
3. Replace the published website files with the contents of this folder (keep the folder contents at repository root; do not upload the outer folder itself).
4. Commit the changes to the publishing branch.
5. Wait for GitHub Pages to redeploy, then hard-refresh the site (Ctrl+F5).

IMPORTANT
- This fixes the known /subcontract/ path issue. The website form still needs a configured form-processing service and notification destination before it can receive live applications.
- The canonical metadata currently points to https://cleaningsubcontracts.com.au; update it when that domain is connected and verified.
