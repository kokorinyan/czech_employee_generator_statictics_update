
import {generateEmployees} from "./employeeGenerator.js";
import {getEmployeeStatistics} from "./employeeStatistics.js";


export function main(dToIn){
    const count = dToIn.count
    const minAge = dToIn.age.min
    const maxAge = dToIn.age.max


    const employees = generateEmployees(count, minAge, maxAge)
    const statistics = getEmployeeStatistics(employees)

    return {employees, statistics}
}

