/**
 * 
 * @param {Takes 2D Array of ID , Lat , Lon} riderArray 
 * @param {Take Object Of ClientX , CLientY} clientLocation 
 * @returns {Array of Object ID , Dist}
 */

function findClientAndRiderDistance(riderArray = [] , clientLocation = {}){

    let {lat:clientX , lon:clientY} = clientLocation
    let distanceArray = []

    for(let [Id , lat , lon] of riderArray){
        let dist = Math.sqrt(Math.pow(lat - clientX , 2) + Math.pow(lon - clientY , 2))
        distanceArray.push({
            Id,
            dist:dist,
            lat,
            lon
        })
    }

    return distanceArray
}

function findNearestDist(distArray = [] , clientLocation = {}){

    let riderId = -1
    let miniRiderDist = Number.MAX_SAFE_INTEGER

    for(let {Id , dist , lat , lon} of distArray){
        if(dist < miniRiderDist){
            miniRiderDist = dist
            riderId = Id
        }

        console.log(`Minimum Dist With Client (${clientLocation.lat}, ${clientLocation.lon}) With Rider Id ${Id} Location (${lat}, ${lon}) is ${dist}`)
    }

    return {
        riderId,
        miniRiderDist
    }
}

/**
 * Creating The Dummy Rider With Fake Latitude and Longitutde 
 * Creating The Dummy Client With Same fake Coordinate
 */

let riderArray = [
    [1, 28.7041, 77.1025],   // Delhi
    [2, 19.0760, 72.8777],   // Mumbai
    [3, 13.0827, 80.2707],   // Chennai
    [4, 22.5726, 88.3639],   // Kolkata
    [5, 51.5074, -0.1278],   // London
    [6, 40.7128, -74.0060],  // New York
    [7, -33.8688, 151.2093], // Sydney
    [8, 35.6895, 139.6917],  // Tokyo
    [9, 48.8566, 2.3522],    // Paris
    [10, -23.5505, -46.6333] // Sao Paulo
]

// Dummy Client location
let clientLocation = {lat: 19.2183, lon: 72.9781}

let distanceArray = findClientAndRiderDistance(riderArray , clientLocation)
let {riderId , miniRiderDist} = findNearestDist(distanceArray , clientLocation)

console.log(riderId , miniRiderDist)