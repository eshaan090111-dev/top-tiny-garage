# Top Tiny Garage — Supabase-connected website

Premium black/red Next.js storefront for an India-focused diecast brand. The public catalogue reads products from Supabase when configured; otherwise it uses the four starter listings. `/admin` includes email/password sign-in, product create/edit/delete, image upload and availability controls.

## 1. Create and configure Supabase

1. A parent/guardian should create and own the Supabase project and related business accounts.
2. In Supabase → SQL Editor, run the complete `supabase/schema.sql` file.
3. In Supabase → Authentication → Users, create the admin user with a parent/guardian-managed email address and a strong unique password. Keep public sign-ups disabled.
4. Copy that user's UUID from Authentication → Users. In SQL Editor run:
   ```sql
   insert into public.admin_users (user_id)
   values ('PASTE-AUTH-USER-UUID-HERE');
   ```
5. In Supabase → Project Settings → API, copy the Project URL and anon/publishable key. Never use the service-role key in this app.
6. Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## 2. Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and `http://localhost:3000/admin`.

## 3. Deploy

Deploy the project to Vercel. Add the same two public Supabase environment variables in Vercel → Project → Settings → Environment Variables, then redeploy. Do not commit `.env.local`.

## Admin capabilities

- Sign in with Supabase Auth (only explicitly allowlisted `admin_users` can change data).
- Add, edit and delete product listings.
- Set price, brand, series, scale, description and availability.
- Upload product photos to the public `product-images` bucket.
- The public storefront reads the live product table.

## Starter catalogue

Four starter listings are inserted by the SQL script at ₹279 each with status `DM to confirm`: Hot Wheels McLaren W1, Hot Wheels Ferrari Dino, Hot Wheels Nissan Skyline and Welly Lamborghini Countach. Confirm exact variant, condition, photos and stock before accepting orders. The ₹279 values are editable from the dashboard.

## Security notes

- Do not publish the Supabase service-role key or database password.
- Keep public account registration disabled. Create the admin account from Supabase dashboard, then allowlist its UUID in `admin_users`.
- Row Level Security restricts product mutations and image uploads to allowlisted admin users.
- Because the founder is a minor, a parent/guardian should supervise hosting, business accounts, customer enquiries and any payment or shipping arrangements.


## WhatsApp contact buttons
Each product has a **DM Manish on WhatsApp** button that opens the seller business chat with the product name and listed price pre-filled. Community links remain separate and open the WhatsApp community invite.


## Public launch / Google indexing

1. Deploy this project to Vercel from a GitHub repository.
2. Add the existing Supabase environment variables in Vercel Project Settings → Environment Variables.
3. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain (for example, your chosen custom domain).
4. Add the domain in Vercel and complete its DNS verification.
5. In Google Search Console, verify the domain and submit `https://YOUR-DOMAIN/sitemap.xml`.
6. Keep `/admin` private; the crawler rules disallow indexing it.

Do not publish `.env.local` or any Supabase secret/service-role key in GitHub. Only the public anon/publishable key belongs in `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Search indexing can take days or weeks and is not guaranteed.
