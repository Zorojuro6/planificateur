[Français](README.fr.md) | English

# Study Planner

A small web application for managing study tasks with deadlines. Tasks are stored in the browser, so they are still there when you reopen the page. Built with HTML, CSS, and JavaScript, with no libraries or server required.

Live demo: https://zorojuro6.github.io/planificateur/

## Features

- Add a task with a title and a due date.
- Tasks are sorted by due date, from the nearest to the farthest.
- A checkbox allows you to mark a task as completed (the text is crossed out).
- Uncompleted tasks with past due dates are marked with the label "Overdue".
- Delete a task.
- Tasks are saved in the browser using `localStorage` and reloaded when the page is opened.
- Invalid saved data is ignored instead of preventing the page from loading.
- Keyboard accessible (`Tab`, `Enter`, and Spacebar), with a visible focus outline.
- After deleting a task, focus returns to the input field.

## Usage

To use the online version, simply open the website link.

No server is required to run it locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/Zorojuro6/planificateur.git
   cd planificateur
   ```

2. Open `index.html` in a browser (double-click the file).

## How It Works

- Tasks are stored as an array of objects: `{ titre, echeance, faite }`.
- The due date is stored as a string in `YYYY-MM-DD` format, which makes it possible to compare and sort dates as text.
- Whenever a change is made, the array is converted to JSON and saved in `localStorage` under the `planificateur.taches` key.
- When the page loads, the JSON data is read and each item is validated before being used.

## Project Structure

```text
planificateur/
├── index.html   # page structure and form
├── style.css    # styles
└── script.js    # logic, saving, and loading
```

## Known Limitations

- Tasks are stored **in this browser, on this device**. They are not shared between a phone and a computer, and they disappear if the browser data is cleared.
- Tasks cannot be edited. You must delete and recreate a task to change it.
- No time selection is available, only dates.
- A title containing only whitespace is accepted.
- The "Overdue" label is calculated when the page is displayed. A page left open overnight will not update automatically.
- No automated tests: all checks were performed manually.
- Tested only in Chrome.

## Possible Improvements

- Add the ability to edit tasks.
- Add task filters (to do, completed, overdue).
- Add JSON export and import.
- Write automated tests for data validation.