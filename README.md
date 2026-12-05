# Nash Porfolio

## Open in VS Code
1. VS Code > File > Open Folder > choose this folder.
2. Install the recommended extension "Live Server" when VS Code asks (or search for it in Extensions).
3. Right-click index.html > Open with Live Server. The page opens at http://127.0.0.1:5500 and refreshes every time you save.

Live Server is set to 127.0.0.1, so only your own computer can see the site.
No VS Code? Double-click index.html, or run:  python -m http.server 8000 --bind 127.0.0.1

## Folder
    Nash Porfolio/
      index.html    page structure (open this one)
      profile.js    EDIT THIS: name, summary, skills, projects, jobs, email, phone, Discord, links
      style.css     colors, fonts, layout (color variables are at the top)
      script.js     behavior: CV, resume, dark mode, contact form, code background
      assets/       your photo and CV PDF
      .vscode/      Live Server settings

## Add your photo and CV
Put nash.jpg and cv.pdf in assets/, then in profile.js set:
    photo: "assets/nash.jpg"
    cvFile: "assets/cv.pdf"

## Put it online for free (GitHub Pages)
1. Make a free account at github.com.
2. New repository > name it nash-portfolio > Public > Create.
3. Add file > Upload files. Drag in the CONTENTS of this folder (index.html must sit at the top level, not inside another folder). Commit.
4. Settings > Pages > Source: "Deploy from a branch" > Branch: main, folder: / (root) > Save.
5. After a minute or two your site is at https://YOUR-USERNAME.github.io/nash-portfolio/
Name the repository YOUR-USERNAME.github.io instead to get the shorter address https://YOUR-USERNAME.github.io/
To update later: edit the files, upload them again (same names) and commit.
