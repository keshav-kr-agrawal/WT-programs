// A small component that only displays the list of issues it is given.
function IssueTable({ issues }) {
    if (issues.length === 0) {
        return <p className="empty">There are no issues in the list.</p>;
    }

    return (
        <table className="issue-table">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Reported by</th>
                </tr>
            </thead>
            <tbody>
                {issues.map((issue) => (
                    <tr key={issue.id}>
                        <td>{issue.id}</td>
                        <td>{issue.title}</td>
                        <td>
                            <span className={"priority " + issue.priority.toLowerCase()}>
                                {issue.priority}
                            </span>
                        </td>
                        <td>{issue.status}</td>
                        <td>{issue.reportedBy}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default IssueTable;
