
// function to count employee age
function calculateAge(birthdate){
    const today = new Date()
    const birth = new Date(birthdate)


    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()

    // checks month difference between today and birthdate to calculate exact age
    if(monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())){
        age--
    }
    return age
}


export function getEmployeeStatistics(employees){
    const numberOfEmployees = employees.length

    // quantity of employees by workload
    const employeesWorkloadStat = {
        10: 0,
        20: 0,
        30: 0,
        40: 0
    }

    //adds count of employee to list for each workload
    employees.forEach(employee => {
        employeesWorkloadStat[employee.workload]++
    })


    // gets employees age
    const ages = employees.map(employee => calculateAge(employee.birthdate))
    //counts average age among all employees
    const averageAge = Math.round(ages.reduce((sum, age) => sum + age, 0) / ages.length)

    // gets min/max num from all ages
    const minAge = Math.min(...ages)
    const maxAge = Math.max(...ages)

    // sorts ages from youngest to oldest
    const sortedAges = [...ages].sort((a, b) => a - b)
    const midAge = Math.floor(sortedAges.length / 2)
    //counts median taking into account if list length is even or odd
    const medianAge = sortedAges.length % 2 === 0 ? (sortedAges[midAge - 1] + sortedAges[midAge]) / 2 : sortedAges[midAge]

    // counts median workload same way as median age
    const workloads = employees.map(e => e.workload).sort((a, b) => a - b)
    const midWorkload = Math.floor(workloads.length / 2)
    const medianWorkload = workloads.length % 2 === 0 ? (workloads[midWorkload - 1] + workloads[midWorkload]) / 2 : workloads[midWorkload]


    const femaleEmployees = employees.filter(e => e.gender === 'female')
    // counts average female workload and rounds it to one digit after comma
    const averageFemaleWorkload = femaleEmployees.length === 0 ? 0
        : Math.round((femaleEmployees.reduce((sum, e) => sum + e.workload, 0) / femaleEmployees.length) * 10) / 10

    //sorts employees by workload
    const employeeSortedByWorkload = [...employees].sort((a, b) => a.workload - b.workload)


    return {
        numberOfEmployees,
        employeesWorkloadStat,
        averageAge,
        minAge,
        maxAge,
        medianAge,
        medianWorkload,
        averageFemaleWorkload,
        employeeSortedByWorkload
    }







}
