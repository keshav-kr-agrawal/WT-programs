# Experiment 8: Issue tracker in React

This is a small Vite + React application with two parts, as the lab list asks.

* Part (a): a table of issues and a form that adds a new issue to the list.
  The list is kept in the state of `App`, the table is the `IssueTable`
  component and the form is the `IssueForm` component.
* Part (b): an `IssueTracker` class component that loads the issues
  asynchronously. The request is started in `componentDidMount`, the loading
  message is shown until the promise resolves, and `componentWillUnmount`
  stops the component from updating after it has been removed from the page.

## How to run it

The project needs Node.js and npm. Open a terminal in this folder and run:

```
npm install
npm run dev
```

The last command prints a local address (usually http://localhost:5173).
Open it in a browser.

To build the production files instead, run `npm run build`. The output is
written to the `dist` folder.

## Files

```
index.html                  page that loads the React application
vite.config.js              Vite configuration with the React plugin
src/main.jsx                entry point, renders App into the page
src/App.jsx                 holds the issue list and shows both parts
src/components/IssueForm.jsx      controlled form that adds an issue
src/components/IssueTable.jsx     table that displays a list of issues
src/components/IssueTracker.jsx   class component, asynchronous loading
src/data/issues.js          first list of issues and the fake fetch function
src/App.css                 styles for the application
```
