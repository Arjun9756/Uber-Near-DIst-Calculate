const { PriorityQueue, Queue } = require('js-sdsl')
const { haversineDist } = require('./HaversineDist')

// Creating The Adj List Of City HLD
// This Graph Represents How One Place in a City is Connected With Another Place

const cityGraph = {                                   // All Four Direction For More You Can Add The Digonal Side As Well
    "0,0": ["0,1", "1,0"],
    "0,1": ["0,0", "0,2", "1,1"],
    "0,2": ["0,1", "0,3", "1,2"],
    "0,3": ["0,2", "1,3"],

    "1,0": ["0,0", "2,0", "1,1"],
    "1,1": ["1,0", "0,1", "1,2", "2,1"],
    "1,2": ["1,1", "0,2", "1,3", "2,2"],
    "1,3": ["1,2", "0,3", "2,3"],

    "2,0": ["1,0", "3,0", "2,1"],
    "2,1": ["2,0", "1,1", "2,2", "3,1"],
    "2,2": ["2,1", "1,2", "2,3", "3,2"],
    "2,3": ["2,2", "1,3", "3,3"],

    "3,0": ["2,0", "3,1"],
    "3,1": ["3,0", "2,1", "3,2"],
    "3,2": ["3,1", "2,2", "3,3"],
    "3,3": ["3,2", "2,3"]
}

// Place -> Array of Object Riders Info {Id , riderLat , riderLon}

const riderInfo = {
    "0,0": [{ id: 1, riderLat: 28.7041, riderLon: 77.1025, status: "idle" }],   // Delhi
    "0,1": [{ id: 2, riderLat: 28.7050, riderLon: 77.1050, status: "busy" }],
    "0,2": [{ id: 3, riderLat: 28.7060, riderLon: 77.1070, status: "idle" }],
    "0,3": [{ id: 4, riderLat: 28.7070, riderLon: 77.1100, status: "busy" }],

    "1,0": [{ id: 5, riderLat: 28.7100, riderLon: 77.1020, status: "idle" }],
    "1,1": [
        { id: 6, riderLat: 28.7120, riderLon: 77.1040, status: "idle" },
        { id: 7, riderLat: 28.7130, riderLon: 77.1050, status: "busy" }
    ],
    "1,2": [{ id: 8, riderLat: 28.7140, riderLon: 77.1070, status: "idle" }],
    "1,3": [{ id: 9, riderLat: 28.7150, riderLon: 77.1090, status: "busy" }],

    "2,0": [{ id: 10, riderLat: 28.7200, riderLon: 77.1020, status: "idle" }],
    "2,1": [{ id: 11, riderLat: 28.7220, riderLon: 77.1040, status: "busy" }],
    "2,2": [{ id: 12, riderLat: 28.7240, riderLon: 77.1060, status: "idle" }],
    "2,3": [{ id: 13, riderLat: 28.7260, riderLon: 77.1080, status: "idle" }],

    "3,0": [{ id: 14, riderLat: 28.7300, riderLon: 77.1020, status: "busy" }],
    "3,1": [{ id: 15, riderLat: 28.7320, riderLon: 77.1040, status: "idle" }],
    "3,2": [{ id: 16, riderLat: 28.7340, riderLon: 77.1060, status: "busy" }],
    "3,3": [{ id: 17, riderLat: 28.7360, riderLon: 77.1080, status: "idle" }]
}
/**
 * 
 * @param {Array of Object} riderInfo 
 * @param {String of Starting Position} node 
 */

function getClientZone(lat, lon) {
    const latIndex = Math.min(3, Math.floor((lat - 28.7041) / 0.003))
    const lonIndex = Math.min(3, Math.floor((lon - 77.1025) / 0.003))
    return `${latIndex},${lonIndex}`
}

/**
 * Assigns the nearest idle rider to the client
 * @param {number} clientLat
 * @param {number} clientLon
 * @param {object} cityGraph
 * @param {object} riderInfo
 * @param {number} maxLevel - BFS depth (default 3)
 */

function assignNearestRider(clientLat, clientLon, cityGraph, riderInfo) {
    const startNode = getClientZone(clientLat, clientLon)
    const queue = new Queue()

    const pq = new PriorityQueue([], (a, b) => a[0] - b[0])

    const visitedCity = new Set()
    visitedCity.add(startNode)
    let level = 0

    queue.push(startNode)
    while (!queue.empty() && level < 3) {
        const size = queue.size()
        for(let i=0 ; i<size ; i++) {

            const front = queue.front()
            queue.pop()

            //Get Rider Info For This City
            for (let riderDetails of riderInfo[front]) {
                let { id, riderLat, riderLon, status } = riderDetails
                if (status === "busy") {
                    continue
                }
                let riderDistFromClient = haversineDist(riderLat, riderLon, clientLat, clientLon)
                pq.push([riderDistFromClient, id, riderLat, riderLon, status, clientLat, clientLon , front])
            }

            // BFS To Neigh City
            for (let neigh of cityGraph[front] || []) {
                if (!visitedCity.has(neigh)) {
                    queue.push(neigh)
                    visitedCity.add(neigh)
                }
            }
        }
        level++
    }

    while (!pq.empty()) {
        const [riderDistFromClient, id, riderLat, riderLon, status, clientLat, clientLon , zone] = pq.top()
        pq.pop()

        const riderObj = riderInfo[zone].find(r => r.id === id)

        const issue = Math.random() < 0.3
        if (issue) {     // Some Technical Issue On Backend System We Are Assuming So Skip Current Ride
            console.log(`Rider With ID ${id} With Dist ${riderDistFromClient} KM is Having Some Technical Issue Searching For Next....`)
            riderObj.status = "busy"
            continue
        }
        else {
            console.log(`Rider With ID ${id} With Dist ${riderDistFromClient} KM is Assigned Successfully With Zone ${zone}`)
            console.log("Sending This Data Via WebScoket To Frontend Server")

            riderObj.status = "busy"
            return { riderDistFromClient:riderDistFromClient + " KM", id, riderLat, riderLon, status, clientLat, clientLon }
        }
    }

    console.log("All riders cancelled or busy now!");
    return null;
}

const clientLat = 28.7110;
const clientLon = 77.1050;

// Call the assignNearestRider function
const assignedRider = assignNearestRider(clientLat, clientLon, cityGraph, riderInfo);

if (assignedRider) {
    console.log("Assigned Rider Details:");
    console.log(assignedRider);
} else {
    console.log("No riders available or all busy/technical issues.");
}