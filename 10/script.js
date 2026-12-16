// Experiment 10: Ajax with plain JavaScript and with jQuery.

// (a) Ajax with XMLHttpRequest, without jQuery.
function loadWithXHR() {
    var output = document.getElementById("xhrResult");
    output.textContent = "Loading data/message.txt ...";

    var request = new XMLHttpRequest();
    request.open("GET", "data/message.txt", true);

    request.onreadystatechange = function () {
        if (request.readyState === 4) {
            if (request.status === 200) {
                output.textContent = request.responseText;
            } else {
                output.textContent = "Request failed with status " + request.status +
                    ". The page has to be opened through a local server.";
            }
        }
    };

    request.send();
}

// (b) and (c) need jQuery, so they are set up after the page has loaded.
$(document).ready(function () {

    // (b) Ajax with the jQuery ajax() method.
    $("#jqueryButton").click(function () {
        $.ajax({
            url: "data/message.txt",
            type: "GET",
            dataType: "text",
            success: function (data) {
                $("#jqueryResult").text(data);
            },
            error: function (request, status, error) {
                $("#jqueryResult").text("Request failed: " + status +
                    ". The page has to be opened through a local server.");
            }
        });
    });

    // (c) getJSON() reads the JSON file and builds a table from it.
    $("#jsonButton").click(function () {
        $.getJSON("data/employees.json", function (employees) {
            var table = "<table class='employees'><tr>" +
                "<th>ID</th><th>Name</th><th>Department</th><th>City</th></tr>";

            $.each(employees, function (index, employee) {
                table += "<tr><td>" + employee.id + "</td><td>" + employee.name +
                    "</td><td>" + employee.department + "</td><td>" + employee.city +
                    "</td></tr>";
            });

            table += "</table>";
            $("#jsonResult").html(table);
        }).fail(function () {
            $("#jsonResult").text("Could not read data/employees.json. " +
                "The page has to be opened through a local server.");
        });
    });

    // (d) parseJSON() turns a JSON string into an object.
    $("#parseButton").click(function () {
        var text = $("#jsonText").val();

        try {
            var parsed = $.parseJSON(text);

            var lines = [];
            lines.push("Type after parseJSON(): " + typeof parsed);
            lines.push("Name  : " + parsed.name);
            lines.push("USN   : " + parsed.usn);
            lines.push("Marks : " + parsed.marks);
            lines.push("Subjects: " + parsed.subjects.join(", "));
            lines.push("");
            lines.push("As a JSON string again:");
            lines.push(JSON.stringify(parsed, null, 2));

            $("#parseResult").text(lines.join("\n"));
        } catch (error) {
            $("#parseResult").text("This is not valid JSON: " + error.message);
        }
    });

});
