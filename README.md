# WT programs

Web Technology laboratory (BCSL504) programs. Each folder holds one experiment
from the lab list, and every folder runs on its own.

## The experiments

| No. | Folder | Open this file | What it demonstrates |
|-----|--------|----------------|----------------------|
| 1 | `1/` | `Myfirstwebpage.html` | Basic HTML tags: a moving text, headings h1 to h6, paragraph, horizontal line, line break, block quote, pre tag and the logical styles. |
| 2 | `2/` | `Table.html` | Class time table with table header and footer, rowspan, colspan, coloured lab hours, coloured elective hours and coloured rows. |
| 3 | `3/` | `selectors.html` | External style sheet `style.css` with rules for h2, h3, hr, p, div, span, time, img and a, and a page that demonstrates element, class, id, grouping, descendant, child, sibling, attribute and pseudo selectors. |
| 4 | `4/` | `registration.html` | Registration form with a variety of input elements, a table used for alignment, and font colours and sizes from CSS. |
| 5 | `5/` | `newspaper.html` | HTML semantic elements (header, nav, section, article, aside, figure, table, footer) with background colours, text colours and sizes. |
| 6 | `6/` | `calculator.html` | Calculator in HTML, CSS and JavaScript: sum, product, difference, remainder, quotient, power, square root and square. |
| 7 | `7/` | `json.html` and `hash.js` | JSON text to a JavaScript object, JSON results to a date, JSON to CSV and CSV to JSON, and a hash from a string with `crypto.createHash()` in Node. |
| 8 | `8/` | `npm run dev` | React application: issues shown in a table with a form to add a new issue, and a second part that loads the issues asynchronously with the lifecycle methods of a class component. |
| 9 | `9/` | `jquery.html` | jQuery: append content at the end of a paragraph and a list, change the state of an element with `animate()`, and change the colour of every div that is animated. |
| 10 | `10/` | `ajax.html` | Ajax: `XMLHttpRequest` without jQuery, `ajax()` with jQuery, `getJSON()` and `parseJSON()`. |

## How to open and run

Most of the experiments are plain HTML pages with no dependencies, so they open
directly in a browser:

* Experiments 1, 2, 3, 4, 5, 6, 7 and 9: open the HTML file in the folder by
  double clicking it. The style sheets, the scripts, the images and jQuery are
  all inside the folder, so nothing has to be downloaded.

Two of them need a little more:

* Experiment 7, part (d): the hash is made with the Node `crypto` module, which
  does not exist in a browser. Open a terminal in the `7` folder and run
  `node hash.js "Basic HTML Tags"`.
* Experiment 8: a React application built with Vite. Open a terminal in the `8`
  folder, run `npm install` and then `npm run dev`, and open the address that
  it prints.
* Experiment 10: the page reads files from the `data` folder with Ajax. A
  browser will not read those files when the page is opened from the file
  system, so this one needs a local server. Open a terminal in the `10` folder
  and run `python3 -m http.server 8000`, then open
  http://localhost:8000/ajax.html. The same page works from any other static
  server, or from an editor that has a live server button.

## Notes

* jQuery 3.7.1 is kept inside the `9` and `10` folders, so those pages work
  without an internet connection.
* The images in experiments 3 and 5 are small SVG files drawn in the folder
  itself, so there are no missing image links.
* Everything was checked in a browser: the pages render and the scripts run.
