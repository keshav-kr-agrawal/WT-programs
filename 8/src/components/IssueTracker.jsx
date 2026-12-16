import React from "react";
import { fetchIssues } from "../data/issues.js";
import IssueTable from "./IssueTable.jsx";

// Part (b) of the experiment. This is a class component, because the data is
// loaded in componentDidMount, which is one of the lifecycle methods.
class IssueTracker extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            issues: [],
            loading: true,
            error: null
        };
        this.mounted = false;
    }

    // componentDidMount runs once, just after the component is put on the page.
    // The request is started here, so the page is already visible to the user.
    componentDidMount() {
        this.mounted = true;
        this.loadIssues();
    }

    // componentDidUpdate runs after every change of props or state.
    componentDidUpdate(previousProps, previousState) {
        if (previousState.loading !== this.state.loading) {
            console.log("loading changed from", previousState.loading, "to", this.state.loading);
        }
    }

    // componentWillUnmount runs before the component is removed from the page.
    componentWillUnmount() {
        this.mounted = false;
    }

    loadIssues() {
        this.setState({ loading: true, error: null });

        fetchIssues()
            .then((issues) => {
                if (this.mounted) {
                    this.setState({ issues: issues, loading: false });
                }
            })
            .catch((error) => {
                if (this.mounted) {
                    this.setState({ error: error.message, loading: false });
                }
            });
    }

    render() {
        if (this.state.loading) {
            return <p className="loading">Loading issues from the server ...</p>;
        }

        if (this.state.error) {
            return (
                <div>
                    <p className="error">Could not load the issues: {this.state.error}</p>
                    <button type="button" onClick={() => this.loadIssues()}>Try again</button>
                </div>
            );
        }

        return (
            <div>
                <p className="note">
                    The list below arrived asynchronously, {this.state.issues.length} issues in total.
                </p>
                <IssueTable issues={this.state.issues} />
                <button type="button" onClick={() => this.loadIssues()}>Reload the list</button>
            </div>
        );
    }
}

export default IssueTracker;
