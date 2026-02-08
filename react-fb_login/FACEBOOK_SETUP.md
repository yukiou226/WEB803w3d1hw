# Fix: "This app isn't available" / "needs at least one supported permission"

This message means your Facebook app has no **supported permissions** configured for Facebook Login. You must add the Facebook Login use case and add permissions in the Meta dashboard.

## Steps (do this first)

1. Go to **[Facebook for Developers](https://developers.facebook.com/apps/)** and open your app.

2. In the **left sidebar**, click **Use cases** (or the pencil icon next to "Use cases").

3. Find the use case **"Authenticate and request data from users with Facebook Login"** and **click on it** to open it.

4. On that use case page you’ll see **Permissions and features**. Click **Add** next to:
   - **`public_profile`** (required for login)
   - **`email`** (optional; needed to show the user’s email after login)

5. Save if prompted. Your app now has “at least one supported permission” and can use Facebook Login.

6. Ensure **Website** is added:
   - Go to **Settings** → **Basic** → scroll to **Add platform** → **Website**.
   - Set **Site URL** to your app URL (e.g. `https://localhost:3000` when using `npm start`).

7. Run your React app (`npm start`) and try **Login with Facebook** again.

## Reference

- [Customize Facebook Login use case (Meta)](https://developers.facebook.com/docs/development/create-an-app/facebook-login-use-case/)
