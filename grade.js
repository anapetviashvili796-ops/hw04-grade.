// grade.js - grade for a score from 0 to 100 and print the evaluation.Did student pass or not.
const score = 87
let grade; 
if (score >= 91)   {grade = "A"} 
else if (score >= 81)  {grade = "B"}
else   {grade = "C"}
const status = score >=51 ? "passed" : "not passed"
switch (grade) {
case "A" : console.log ("The best"); break ;
case "B" : console.log ("medium"); break ;
case "C" : console.log ("good") ; break ;
default: console.log ("you can do better")    } 
