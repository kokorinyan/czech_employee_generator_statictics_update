
import {maleNames, femaleNames} from "./data/names.js";
import {surnames} from "./data/surnames.js";

import {getRandomItem, getRandomGender} from "./utils/random.js";
import {generateBirthDate} from "./utils/date.js";

const workloads = [10, 20, 30, 40]

// chooses name depending on gender
function generateFirstName(gender){
    if (gender === "male"){
        return getRandomItem(maleNames)
    } else {
        return getRandomItem(femaleNames)
    }
}

function generateWorkloads(){
    return getRandomItem(workloads)
}

// collecting everything into one list
export function generateEmployee(min, max){
    const gender = getRandomGender()

    return{
        name: generateFirstName(gender),
        surname: getRandomItem(surnames),
        gender: gender,
        birthdate: generateBirthDate(min, max),
        workload: generateWorkloads()
    }
}

// loop to generate n number of employees
export function generateEmployees(count, min, max){
    const employees = []

    for (let i = 0; i < count; i++) {
        employees.push(generateEmployee(min, max))
    }

    return employees
}


