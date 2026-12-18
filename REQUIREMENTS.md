# Todo List — Requirements & Context

An Odin Project assignment: a todo list app where todos are organized into projects, with the data saved in localStorage.

## 1. Todo items

- Todos are objects that get created dynamically. Make them with **factories** or **constructors/classes**.
- Minimum properties:
  - [x] `title`
  - [x] `description`
  - [x] `dueDate`
  - [x] `priority`
- Optional extras: `notes`, `checklist`.

## 2. Projects

- [ ] Todos are grouped into **projects** (separate lists).
- [ ] When the app first opens, a **default project** exists and new todos go into it.
- [ ] Users can **create new projects**.
- [ ] Users can **choose which project** a todo goes into.

## 3. Architecture

- [ ] Keep the **application logic** (creating todos, marking them complete, changing priority, etc.) separate from the **DOM code**.
- [ ] Put each in its **own module**.

## 4. User interface

The look is up to you. The UI must let the user:

- [ ] View all projects.
- [ ] View all todos in each project (title and due date, maybe a different color for each priority).
- [ ] Expand a single todo to see and edit its details.
- [ ] Delete a todo.

Inspiration: Todoist, Things, any.do.

## 5. Libraries

- Since you're using webpack, you can add npm packages.
- Suggested: **[date-fns](https://date-fns.org/)** for formatting and working with dates.

## 6. Persistence (localStorage)

- [ ] **Save** projects and todos to `localStorage` every time a project or todo is created (and when one is updated or deleted).
- [ ] **Load** that data when the app starts.
- [ ] Don't crash if there's **no saved data** yet.
- Data is only stored on the user's own computer.

### Gotchas

- `localStorage` only stores strings, so convert your data to JSON when saving and parse it when loading.
- **Functions can't be stored in JSON.** After loading, you have to find a way to give your objects their methods back.
- To see saved data: DevTools → **Application** → **Local Storage**.
