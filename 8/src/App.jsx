import { useState } from "react";
import IssueForm from "./components/IssueForm.jsx";
import IssueTable from "./components/IssueTable.jsx";
import IssueTracker from "./components/IssueTracker.jsx";
import { initialIssues } from "./data/issues.js";

function App() {
    const [issues, setIssues] = useState(initialIssues);

    // Called by the form when a new issue is submitted.
    function addIssue(issue) {
        const nextId = issues.length === 0 ? 1 : Math.max.apply(null, issues.map((item) => item.id)) + 1;
        setIssues([...issues, { ...issue, id: nextId }]);
    }

    return (
        <div className="app">
            <h1>Issue Tracker</h1>
            <p className="intro">
                Web Technology experiment 8. Part (a) keeps the list of issues in the
                state of a component and adds new issues from a form. Part (b) loads
                the list asynchronously in a class component.
            </p>

            <section className="panel">
                <h2>Part (a): table of issues and the form to add one</h2>
                <IssueForm onAdd={addIssue} />
                <IssueTable issues={issues} />
            </section>

            <section className="panel">
                <h2>Part (b): issues loaded asynchronously with lifecycle methods</h2>
                <IssueTracker />
            </section>
        </div>
    );
}

export default App;
