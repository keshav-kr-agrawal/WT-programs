// Experiment 9: jQuery append, animate and colour change.

$(document).ready(function () {

    var itemCount = 3;

    // (a) Append content at the end of an existing paragraph and list.
    $("#appendButton").click(function () {
        $("#intro").append(" This sentence was added at the end of the paragraph using append().");

        itemCount = itemCount + 1;
        $("#list").append("<li>Item " + itemCount + " added with append()</li>");

        $("#appendStatus").text("append() has run " + itemCount + " times");
    });

    // (b) Change the state of an element with a CSS style using animate().
    // The box grows, fades a little and its font becomes larger.
    $("#animateButton").click(function () {
        var box = $("#growBox");

        if (box.hasClass("grown")) {
            box.removeClass("grown");
            box.animate({
                width: "160px",
                height: "90px",
                opacity: 1,
                fontSize: "14px"
            }, 1200);
            box.text("Small box");
        } else {
            box.addClass("grown");
            box.animate({
                width: "320px",
                height: "180px",
                opacity: 0.75,
                fontSize: "22px"
            }, 1200);
            box.text("Big box");
        }
    });

    // (c) Change the colour of any div that is animated.
    // Each div with class box is animated, and the step callback of animate()
    // changes its background colour as the animation moves forward.
    $("#colourButton").click(function () {
        $("div.box").each(function (index) {
            var box = $(this);
            var delay = index * 250;

            box.animate({ left: "220px" }, {
                duration: 1000,
                delay: delay,
                step: function (now, effect) {
                    // effect.pos goes from 0 at the start to 1 at the end
                    var red = Math.round(74 + (effect.pos * 160));
                    var green = Math.round(144 - (effect.pos * 90));
                    var blue = Math.round(217 - (effect.pos * 150));
                    $(this).css("background-color", "rgb(" + red + "," + green + "," + blue + ")");
                },
                complete: function () {
                    $(this).text("colour changed");
                }
            });
        });
    });

});
