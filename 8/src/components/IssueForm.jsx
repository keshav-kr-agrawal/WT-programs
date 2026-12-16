import { useState } from "react";

// The form that adds a new issue to the list. The values of the fields are
// kept in state, and the finished issue is passed up to the parent with onAdd.
function IssueForm({ onAdd }) {
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [reportedBy, setReportedBy] = useState("");
    const [message, setMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (title.trim() === "") {
            setMessage("Please type the title of the issue.");
            return;
        }

        onAdd({
            title: title.trim(),
            priority: priority,
            status: "Open",
            reportedBy: reportedBy.trim() === "" ? "Unknown" : reportedBy.trim()
        });

        setTitle("");
        setPriority("Medium");
        setReportedBy("");
        setMessage("Issue added to the table.");
    }

    return (
        <form className="issue-form" onSubmit={handleSubmit}>
            <div className="field">
                <label htmlFor="title">Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    placeholder="What is the problem?"
                    onChange={(event) => setTitle(event.target.value)}
                />
            </div>

            <div className="field">
                <label htmlFor="priority">Priority</label>
                <select
                    id="priority"
                    value={priority}
                    onChange={(event) => setPriority(event.target.value)}
                >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>
            </div>

            <div className="field">
                <label htmlFor="reportedBy">Reported by</label>
                <input
                    id="reportedBy"
                    type="text"
                    value={reportedBy}
                    placeholder="Your name"
                    onChange={(event) => setReportedBy(event.target.value)}
                />
            </div>

            <button type="submit">Add issue</button>

            {message !== "" && <p className="message">{message}</p>}
        </form>
    );
}

export default IssueForm;
