let age = parseInt(inp[0]); // Don't change this line
let height = parseInt(inp[1]); // Don't change this line
let has_adult = inp[2] === "true"; // Don't change this line

// Write your code below
if (age >= 12) {
    if (height > 150) {
        if (age < 15) {
            if (has_adult) {
                console.log("You can ride with adult supervision!");
            } else {
                console.log("Sorry, you need an adult with you");
            }
        } else {
            console.log("You can ride by yourself!");
        }
    } else {
        console.log("Sorry, you're not tall enough");
    }
} else {
    console.log("Sorry, you're too young");
}
//ПРимер иерархичности условий