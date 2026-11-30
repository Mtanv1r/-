<div align="center">

# 🛒 বাজার দর | BazarDor

**সকল পণ্যের দাম এক নজরে**
*Daily Bangladeshi market prices at a glance, in Bangla.*

</div>

---

## 📖 About

**বাজার দর (BazarDor)** is a Bangla-first web app that helps people check today's prices of everyday essentials such as rice, lentils, oil, vegetables, fish, meat, eggs, milk and spices. It shows which products got more expensive or cheaper since yesterday, and lets you compare prices across markets in every division of Bangladesh.

Prices, units, dates and percentages are all shown in Bangla, and the interface works on phones, tablets and desktops.

## 🧰 Technologies Used

| Area | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org/) (App Router, Server Components) |
| Language | TypeScript, React |
| Styling | Tailwind CSS, DaisyUI |
| Authentication | [Better Auth](https://www.better-auth.com/) (email/password and Google sign-in) |
| Database | MongoDB |
| Data source | BazarDor open API (`openapi.programming-hero.com/api/bazardor`) |
| UI extras | `react-marquee-text` for the price ticker |

## ✨ Key Features

1. **Live price ticker:** A scrolling marquee shows every product with its emoji, today's price per unit and an up 📈 or down 📉 trend.
2. **Price rise and fall highlights:** Dedicated sections list the products whose price went up or down today, with the percentage change, plus an "all prices together" grid.
3. **Product detail page:** Each product shows today's price, the change from yesterday, the highest, lowest and average price, and every market's min, average and max price grouped by division.
4. **Secure authentication:** Sign up and sign in with email and password or with Google. A user menu and a profile page show the account's details, and users can sign out.
5. **Bangla-first, responsive design:** Bangla numerals, units (কেজি, লিটার, ডজন, পিস), a Bangla date block, and a consistent red and green theme that adapts to any screen size.

## 🚀 Getting Started

```bash
# 1. clone the repository
git clone <your-repo-url>
cd bazar

# 2. install dependencies
npm install

# 3. add environment variables (see below), then start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URL=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_random_secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

For Google sign-in, add `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI in the Google Cloud Console.

## 📁 Project Structure

```
app/
├── api/auth/[...all]/   # Better Auth route handler
├── products/[id]/       # product detail page
├── signin/  signup/     # authentication pages
├── profile/             # user profile
├── loading.tsx          # loading screen
└── not-found.tsx        # 404 page
lib/
├── auth.ts              # Better Auth server config
└── auth-client.ts       # Better Auth client
```

Adjust this section to match your actual folders.

## 📄 License

This project is for learning and personal use.
