/*our task is to write a function, fizzBuzz, that accepts a number and returns a string:

'fizz' if the number is divisible by 3;
'buzz' if the number is divisible by 5;
'fizzbuzz' if the number is divisible by both 3 and 5.
'{number}' if the number doesn't fulfil any of the above conditions.
As you create the function in fizzbuzz.js, you should also write tests in index.test.js. You'll need to create your own test cases as you go.

*/

function fizzBuzz(number){
    
let text = number.toString(); 
    

    if (text%3){
      console.log ("fizz")

    }
    else if (text%5) 
        console.log ("buzz")

    else if (text%3 && number % 5) {
        console.log ("fizzBuzz")

    }
    

}
console.log (fizzBuzz(30))