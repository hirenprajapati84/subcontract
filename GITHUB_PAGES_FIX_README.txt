GITHUB PAGES DEPLOYMENT - INLINE ASSET VERSION

This version embeds the complete stylesheet and site JavaScript directly into every HTML page. The site no longer depends on GitHub Pages resolving /assets/styles.css or /assets/site.js.

IMPORTANT: Upload the CONTENTS of this ZIP into the ROOT of the repository selected in GitHub Pages. Do not upload the ZIP file itself and do not put the contents inside an additional folder.

At repository root, index.html should sit alongside assets/, services/, locations/, resources/, and other HTML pages.

Then open GitHub repository > Settings > Pages and confirm the publishing branch/folder points to the location where index.html was replaced. Open Actions and wait for the Pages deployment workflow to finish successfully.

After deployment, hard refresh with Ctrl+F5 or test in a private/incognito window.

If the page still displays unstyled after these files are committed and deployed, the repository's Pages source is pointing to a different branch/folder or a different repository than the one being edited.
