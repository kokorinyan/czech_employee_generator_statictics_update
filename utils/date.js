
import {getRandomInt} from "./random.js";

// generates random date
export function generateBirthDate(min, max){
    // getting a current year
    const currentYear = new Date().getFullYear()

    const age = getRandomInt(min, max)
    const year = currentYear - age
    const month = getRandomInt(0, 11)
    const day =  getRandomInt(0, 28)

    const birthDate = new Date(Date.UTC(year, month, day))


    return birthDate.toISOString()
}