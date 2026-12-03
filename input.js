const readline = require("readline");

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout

});
rl.question("What is your name?", function(name){
    console.log("Hello " + name + "!");
    

rl.question("Enter your age?", function(age){
    console.log("your age is " + age + "!");
    

rl.question("Enter your course?", function(course){
    console.log("your course " + course + "!");


rl.question("Enter your college?", function(college){
    console.log("your college is " + college + "!");

    rl.close();
            });
        });
    });
});
