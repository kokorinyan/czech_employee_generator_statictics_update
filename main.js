
import {generateEmployees} from "./employeeGenerator.js";


export function main(dToIn){
    const count = dToIn.count
    const minAge = dToIn.age.min
    const maxAge = dToIn.age.max


    return generateEmployees(count, minAge, maxAge)
}