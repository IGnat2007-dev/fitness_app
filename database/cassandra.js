import cassandra from "cassandra-driver";

const client=new cassandra.Client({
    contactPoints:['localhost:9042'],
    localDataCenter:'datacenter1',
});

client.connect()
.then(()=>console.log("SUCCESS CASSANDRA CONNECTION "))
.catch((err)=>console.log('ERROR WITH CONNECTION TO CASSANDRA '+err))

export default client;