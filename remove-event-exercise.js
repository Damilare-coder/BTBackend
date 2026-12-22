import { EventEmitter } from "events"

const shopEvents = new EventEmitter();


function notifyOwner(){

    console.log("New order notification!");
}

function recordOrder(){

    console.log("Order recorded!");

}

//Register both listeners
shopEvents.on("orderPlaced", notifyOwner)
shopEvents.on("orderPlaced", recordOrder)

// first emission: both listeners respond
shopEvents.emit("orderPlaced")

//Remove only the notification listener
shopEvents.off("orderPlaced", notifyOwner)

//Second emission: only recordOrder responds
shopEvents.emit("orderPlaced")


console.log(shopEvents.listenerCount("orderPlaced"));
