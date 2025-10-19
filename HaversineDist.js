/**
 * @param {RiderLat , RiderLon , ClientLat , ClientLon}
 * @returns {Distance Between Rider and Client}
 */
function haversineDist(riderLat, riderLon, clientLat, clientLon) {
    let dLat = (clientLat - riderLat) * Math.PI / 180.0
    let dLon = (clientLon - riderLon) * Math.PI / 180.0

    let lat1 = (riderLat) * Math.PI / 180.0
    let lat2 = (clientLat) * Math.PI / 180.0

    let distCal = Math.pow(Math.sin(dLat / 2), 2) + Math.pow(Math.sin(dLon / 2), 2) * Math.cos(lat1) * Math.cos(lat2)
    let radius = 6371
    let c = 2 * Math.asin(Math.sqrt(distCal))

    return radius * c
}

function findAllRiderDistance(riderArray , clietLocation){

    let distanceArray = []

    let clientLat = clietLocation.lat
    let clientLon = clietLocation.lon

    for(let [Id , riderLat , riderLon] of riderArray){
        let dist = haversineDist(riderLat , riderLon , clientLat , clientLon)
        distanceArray.push({
            Id,
            dist,
            riderLat,
            riderLon,
            clientLat,
            clientLon
        })
    }
    return distanceArray
}

function findMinimumDist(distanceArray = []){
    if(distanceArray.length === 0)
        return null

    let minDist = Number.MAX_SAFE_INTEGER
    let ans;

    for(let {Id , dist , riderLat , riderLon , clientLat , clientLon} of distanceArray){
        if(minDist > dist){
            ans = {Id , dist , riderLat , riderLon , clientLat , clientLon}
            minDist = Math.min(dist , minDist)
        }
        console.log(`Rider ID ${Id} Minimum Dist is ${dist}`)
    }

    return ans
}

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

let clientLocation = {lat: 19.2183, lon: 72.9781}
let distanceArray = findAllRiderDistance(riderArray , clientLocation)

let minimumDistanceObject = findMinimumDist(distanceArray)
console.log(minimumDistanceObject)

module.exports = {findAllRiderDistance , findMinimumDist , haversineDist}