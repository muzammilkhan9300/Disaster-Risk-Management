const { MongoClient } = require('mongodb');

async function testAllConnections() {
  const connections = [
    {
      name: 'Direct single node',
      uri: 'mongodb://muzammil:DisasterHub@cluster0.xh8zj9u.mongodb.net:27017/DisasterHub?retryWrites=true&w=majority'
    },
    {
      name: 'Full replica set',
      uri: 'mongodb://muzammil:DisasterHub@cluster0-shard-00-00.xh8zj9u.mongodb.net:27017,cluster0-shard-00-01.xh8zj9u.mongodb.net:27017,cluster0-shard-00-02.xh8zj9u.mongodb.net:27017/DisasterHub?ssl=true&replicaSet=atlas-14g0vc-shard-0&authSource=admin&retryWrites=true&w=majority'
    },
    {
      name: 'Simplified connection',
      uri: 'mongodb+srv://muzammil:DisasterHub@cluster0.xh8zj9u.mongodb.net/DisasterHub?retryWrites=true&w=majority&ssl=true'
    }
  ];

  for (const conn of connections) {
    console.log(`\n🔍 Testing: ${conn.name}`);
    console.log(`URI: ${conn.uri.replace(/:(.*)@/, ':****@')}`);
    
    const client = new MongoClient(conn.uri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });

    try {
      await client.connect();
      console.log('✅ SUCCESS! Connected to MongoDB');
      await client.close();
      return conn.uri; // Return the first successful connection
    } catch (error) {
      console.error('❌ FAILED:', error.message);
      await client.close();
    }
  }
  
  return null;
}

testAllConnections().then(workingURI => {
  if (workingURI) {
    console.log('\n🎉 Working connection string:');
    console.log(workingURI);
    process.exit(0);
  } else {
    console.log('\n💥 All connection attempts failed');
    process.exit(1);
  }
});