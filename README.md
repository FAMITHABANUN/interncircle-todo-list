# TaskFlow — Interactive To-Do List

Project 02 of the InternCircle Full Stack Web Development Internship.

## Features
- Add tasks with the **Add** button or the **Enter** key
- Mark tasks completed with checkboxes
- Delete individual tasks
- Tasks are saved in LocalStorage and restored after a refresh
- Total, completed and pending counts
- Friendly empty-list message
- Blank and space-only tasks are rejected
- Responsive layout for desktop, tablet and mobile

## Tech stack
HTML5, CSS3 and vanilla JavaScript. No backend, frameworks or external libraries.

## Run locally
Open `index.html` in a modern browser.

## Deploy with GitHub Pages
1. Create a public repository, for example `todo-list`.
2. Upload all four files to the root of the `main` branch.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. After a minute or two, visit `https://famithabanun.github.io/todo-list/`.

## How it works
- `tasks` is an array of objects: `{ id, text, completed }`.
- `saveTasks()` stores it with `JSON.stringify()`; `loadTasks()` reads it with `JSON.parse()`.
- Submitting the form covers both Enter and the Add button.
- One listener on the list handles all checkboxes and delete buttons (event delegation).
- Task text is inserted with `textContent`, so typed HTML is shown as plain text.

## Manual test checklist
| Step | Expected result |
|---|---|
| Submit an empty or space-only input | Error message, nothing added |
| Add tasks using Enter and Add | Both appear; counts update |
| Tick a task | Struck through; completed count rises |
| Refresh | Tasks and ticks remain |
| Delete a task, then refresh | It stays deleted |
| Delete all tasks | Empty message appears |

## Limitations
Tasks stay in one browser on one device. Clearing site data removes them.

## Author
Famitha Banu N — [GitHub](https://github.com/FAMITHABANUN)
