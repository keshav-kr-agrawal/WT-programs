// The list that is shown when the page is opened for the first time.
export const initialIssues = [
    { id: 1, title: "Login page does not accept a trailing space", priority: "High", status: "Open", reportedBy: "Ananya" },
    { id: 2, title: "Time table table overflows on a small screen", priority: "Medium", status: "Open", reportedBy: "Rohan" },
    { id: 3, title: "Registration form resets the file input", priority: "Low", status: "Closed", reportedBy: "Meera" }
];

// The list that the asynchronous part of the experiment loads.
const issuesFromServer = [
    { id: 101, title: "Lab record page prints the footer twice", priority: "High", status: "Open", reportedBy: "Arjun" },
    { id: 102, title: "Ajax page shows nothing when opened from file://", priority: "Medium", status: "Open", reportedBy: "Keshav" },
    { id: 103, title: "Calculator does not clear the error message", priority: "Low", status: "Closed", reportedBy: "Ananya" },
    { id: 104, title: "Issue form accepts an empty title", priority: "High", status: "Open", reportedBy: "Rohan" }
];

// A promise that behaves like a slow request to a server. The data arrives
// after a short delay, so the component has to show a loading message first.
export function fetchIssues() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (issuesFromServer.length === 0) {
                reject(new Error("The server returned an empty list"));
            } else {
                resolve(issuesFromServer);
            }
        }, 1200);
    });
}
