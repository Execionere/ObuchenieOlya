// const myCity = {
//     city: 'Russia',
//     popular: true,
//     country: 'Moscow'
// }

// myCity.city = 'NW'
// console.log (myCity.city)

// myCity.nation = 100
// console.log (myCity)

// delete myCity.popular
// console.log (myCity)

// myCity ['popular'] = 'YES'
// console.log (myCity)

// const countryName = 'country'
// myCity[countryName] = 'USA'
// console.log(myCity)

// myCity.info = {
//     oblast: 10,
//     name: 'Krasnoznavensk'
// }
// console.log (myCity)
// console.log (myCity.info.oblast)

// delete myCity.info.name
// console.log (myCity)


const myName = 'Oleg'
const statys = 'Pidor'

const userProfile = {
    myName,
    statys,
    age: 30,
    nation: function () {
        const nazvanie = 'Russian '
        const rasa = 'Mordvin'
        const ravno = nazvanie + rasa
        return ravno
    }
}
console.log(userProfile,userProfile.nation())
