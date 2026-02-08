# React Facebook Login (Module 5 Week 3 Day 1 Homework)

OAuth Facebook Login integrated into a React app using `react-facebook-login`.

## Setup

### 1. Facebook App (if not done yet)

1. Go to [Facebook for Developers](https://developers.facebook.com/apps/) and create an app (e.g. "React_Login").
2. In the app dashboard: **Settings** → **Basic** → copy your **App ID**.
3. Click **+ Add Platform** → choose **Website**.
4. Set **Site URL** to your app origin, e.g. `https://localhost:3000` (HTTPS when using `npm start`).
5. Save changes.

### 1b. Required: Add Facebook Login permissions (fixes "app isn't available" / "needs at least one supported permission")

Your app must have the Facebook Login use case configured with at least one permission:

1. In the left sidebar, click **Use cases** (or the pencil icon).
2. Open **"Authenticate and request data from users with Facebook Login"**.
3. Click **Add** next to **`public_profile`** and **`email`** under Permissions and features.
4. Save. Without this, you get "This app isn't available" or "This app needs at least one supported permission."

See **[FACEBOOK_SETUP.md](./FACEBOOK_SETUP.md)** for step-by-step instructions and screenshots reference.

### 2. Use your App ID in the app

In `src/App.js`, replace `YOUR_FACEBOOK_APP_ID` with your Facebook App ID:

```js
<FacebookLogin
  appId="YOUR_FACEBOOK_APP_ID"
  ...
/>
```

### 3. Run the app

```bash
npm install   # if needed (use --legacy-peer-deps if you see peer dependency errors)
npm start
```

The app runs with **HTTPS** (required by Facebook Login). Accept the self-signed certificate in the browser if prompted.

## Behavior

- **Not logged in:** Login form (email/password) and "Login with Facebook" button.
- **After Facebook login:** Redirect to home screen showing name, email, and profile picture from Facebook.

## Due

On or before Sunday, 10:30 PM PT. Submit the GitHub URL on GAP Week 3 Day 1 Homework.
