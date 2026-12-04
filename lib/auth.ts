// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";

// const client = new MongoClient(process.env.MONGODB_URL as string);
// const db = client.db("noai");

// export const auth = betterAuth({
//    //...other options
//   emailAndPassword: { 
//     enabled: true, 
//   }, 
//    socialProviders: {
//         google: { 
//             clientId: process.env.GOOGLE_CLIENT_ID as string, 
//             clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
//         }, 
//     },
//   database: mongodbAdapter(db, {
//     client,
//   }),
// });






// 2nd attempt 


// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";

// const client = new MongoClient(process.env.MONGODB_URL as string);
// const db = client.db("noai");

// export const auth = betterAuth({
//     //...other options
//   emailAndPassword: { 
//     enabled: true, 
//   }, 
  
//   database: mongodbAdapter(db, {
//     client,
//   }),
// });


import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGODB_URL as string);
const db = client.db("noai");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  trustedOrigins: [
    "http://localhost:3000",
    "https://bazar-dor-jpi3.vercel.app",
  ],
});