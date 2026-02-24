function calculateArea() {

    var choice = prompt(
        "Welcome to area calculator.\n" +
        "Please enter your choice:\n" +
        "1. Area of Rectangle\n" +
        "2. Area of triangle\n" +
        "3. Area of circle\n" +
        "4. Area of parallelogram" 
    );

    if (choice == '1') {
        var l = prompt("enter the lenght");
        var b = prompt( "enter the breadth");
        var result = Number(l) * Number(b);
        alert("the area is "  + result);
    }
    if (choice == '2') {
        var h = prompt("enter the height");
        var b = prompt("enter the base");
        var result = Number(h) * Number(b);
        alert("the area is " + result);
    }

    if (choice == '3') {
        var r = prompt("enter the radius");
        var result =  3.1416 * Number(r) * Number(r);
        alert("the area is " + result);
    }

    if (choice == '4') {
        var h = prompt("enter the height");
        var cb = prompt("enter the corresponding base");
        var result = Number(h) * Number(cb);
        alert("the area is " + result);
    }
}