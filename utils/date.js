
import {getRandomInt} from "./random.js";

// generates random date
export function generateBirthDate(min, max){
    // getting a current year
    const currentYear = new Date().getFullYear()

    const age = getRandomInt(min, max)
    const year = currentYear - age
    const month = getRandomInt(0, 11)
    const day =  getRandomInt(0, 28)

    // returns string date so it will be clear, without hours, minutes etc.
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}