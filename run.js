
import {main} from "./main.js";

//test run file
const dToIn = {
    count: 50,
    age: {
        min: 19,
        max: 35
    }
}
const dToOut = main(dToIn)
// unpacks objects
console.log(JSON.stringify(dToOut, null, 2))
