// Calculator functionality using jQuery

$(document).ready(function () {
    // When the calculate button is clicked
    $("#calculateBtn").click(function () {
        calculateTotal();
    });

    // Also calculate when Enter key is pressed in the hours input
    $("#hoursInput").keypress(function (e) {
        if (e.which === 13) { // 13 is the Enter key
            calculateTotal();
        }
    });
});

function calculateTotal() {
    // Get the number of hours entered
    var hours = $("#hoursInput").val();

    // Clear any previous error messages
    $("#errorMessage").text("");
    $("#totalCost").val("");

    // Validation: Check if hours is empty
    if (hours === "" || hours === null) {
        $("#errorMessage").text("Please enter the number of hours.");
        return;
    }

    // Validation: Check if hours is a positive number
    hours = parseFloat(hours);
    if (isNaN(hours) || hours <= 0) {
        $("#errorMessage").text("Please enter a positive number.");
        return;
    }

    // Get the hourly rate (remove the $ sign and parse)
    var hourlyRate = 75.00;

    // Calculate total
    var total = hours * hourlyRate;

    // Display the result with $ formatting
    $("#totalCost").val("$" + total.toFixed(2));
}