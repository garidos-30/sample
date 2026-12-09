# Git Classroom Demo

A small HTML, CSS and JavaScript task-list website for practising Git and GitHub.

## Files

- `index.html` — page structure
- `style.css` — page styling
- `script.js` — add-task and delete-task behaviour

## Run the website

1. Open this folder in VS Code.
2. Open `index.html` in a browser, or use the VS Code Live Server extension.
3. Add a task and try deleting it.

## Suggested Git classroom exercise

Start in this folder's terminal:

```bash
git init
git status
git add .
git commit -m "Initial commit"
```

Create a GitHub repository, connect it, then push your main branch:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Create a feature branch:

```bash
git switch -c feature-delete-button
```

The delete button is already implemented in this starter project. To practise a change on the feature branch, try changing its label to `Remove`, or add a confirmation message before deleting a task.

Then save and push the branch:

```bash
git status
git add .
git commit -m "Improve task delete button"
git push -u origin feature-delete-button
```

On GitHub, create a Pull Request with:

- Base: `main`
- Compare: `feature-delete-button`

Review it and merge it. Then update your local `main` branch:

```bash
git switch main
git pull origin main
```

Delete the feature branch when you no longer need it:

```bash
git branch -d feature-delete-button
```

**Important:** Replace the example GitHub URL with your own repository URL. If your teacher has already connected the repository, do not add a second remote.
