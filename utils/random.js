
// generates number in min/max range
export function getRandomInt(min, max){
    return Math.floor(Math.random() * (max - min + 1) + min)
}


//returns random item from chosen array
export function getRandomItem(array){
    const index = getRandomInt(0, array.length - 1)
    return array[index]
}


// 50/50 male or female
export function getRandomGender(){
    return Math.random() < 0.5 ? "male" : "female"
}
