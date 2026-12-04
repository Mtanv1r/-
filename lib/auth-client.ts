// import { createAuthClient } from "better-auth/react"
// export const authClient = createAuthClient({
//     /** The base URL of the server (optional if you're using the same domain) */
//     baseURL:process.env.BETTER_AUTH_URL
// })

import { createAuthClient } from "better-auth/react"
export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: process.env.BETTER_AUTH_URL,
      // ...your existing options
  trustedOrigins: [
    "http://localhost:3000",
    "https://bazar-dor-jpi3.vercel.app", // your real Vercel address
  ],

})

