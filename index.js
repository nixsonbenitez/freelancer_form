/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;


//create a freelancer array of NUM_FREELANCERS
//This means two things - you need a function to make a freelancer, just like
// we had the makeQuote function and (2) you need to create the array 
// - naybe (probably) with array.from, just like we did in class.


/**  @returns {Freelancer} */
    function makeFreelancer(){
        const name = NAMES[Math.floor(Math.random() * NAMES.length)]
        const occupation =  OCCUPATIONS[Math.floor(random() * OCCUPATIONS.length)];
        const rate =
            PRICE_RANGE.min +
            Math.floor(Math.random() * PRICE_RANGE.max - PRICE_RANGE.min);
            return {name, occupation, rate};
}