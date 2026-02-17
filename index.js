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
        const occupation =  OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
        const rate = 
            PRICE_RANGE.min + Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min));
            return {name, occupation, rate};
}

const freelancers = Array.from ({ length: NUM_FREELANCERS}, makeFreelancer);

//You will need two functions (but not the only two!) to create the UI - you will need
// a function that creates ONE row from ONE FREELANCER OBJECT, and a function 
// that creates one row for each freelancer object in the freelancers array, and then puts all of those rows inside a table.

//

function AverageRate(){
    const $p = document.createElement('p');
    $p.textContent = `The average rate is $${getAverageRate(freelancers)}`
    return $p;
}

function getAverageRate(freelancers){
    let total = 0;
    
    for(const freelancer of freelancers){
        total = total + freelancer.rate;
    }
    return total / freelancers.length;
}

const averageRate = getAverageRate(freelancers);


// we are going to be creating the thead below:

function FreelancerRows(){
    const $tbody =document.createElement('tbody');
    $tbody.id = 'FreelancerRows';

for (const freelancer of freelancers){
    const $tr = document.createElement('tr');

    const $name = document.createElement('td');
    $name.textContent = freelancer.name;
    $tr.appendChild($name);

    const $occupation = document.createElement('td');
    $occupation.textContent = freelancer.occupation;
    $tr.appendChild($occupation);
    
    const $rate = document.createElement('td');
    $rate.textContent = freelancer.rate;
    $tr.appendChild($rate);

    $tbody.appendChild($tr);
}
return $tbody;
}


// we are going to be creating the tdata below:

function render(){
    const $app = document.querySelector('#app');
    $app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <AverageRate></AverageRate>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody id="FreelancerRows"></tbody>
    </table>
    `;
    $app.querySelector('AverageRate').replaceWith(AverageRate());
    $app.querySelector('#FreelancerRows').replaceWith(FreelancerRows())
}
render();