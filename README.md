# Keeping You in Touch: locked version (demonstration)

A large-print web app that helps seniors use phones, computers and online apps.
Owned and operated by Interactive Communications.

**This version is a demonstration of free and subscriber access.** The bar at the
top switches between a free visitor and a subscriber. The sign-in and payment are
pretend. Nothing is really locked: every guide is in these files, so anyone who has
them can read everything. Do not sell subscriptions with this version.

It is plain HTML, CSS and JavaScript. There is nothing to install or build.

## Try it on your computer

Double-click `index.html`. It opens in your browser.

## Put it on GitHub

1. Sign in at github.com and create a new repository, for example `keeping-you-in-touch-locked`. Keep it separate from your main one.
2. On the new repository's page, choose **uploading an existing file**.
3. Drag in everything that is inside this folder: `index.html`, `README.md`, the pictures, the sample PDF, and the `css` and `js` folders.
4. Press **Commit changes**.

## Show it as a website with GitHub Pages

1. In the repository, open **Settings**, then **Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then **Save**.
4. After a few minutes the web address appears on the same page.

On GitHub's free plan the repository must be public, so anyone can see the code.
GitHub's rules do not allow Pages to be used as free hosting for an online
business. Before you sell subscriptions, move the site to a web host that allows it.
https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## What works, and what does not

| Feature | On an ordinary website |
|---|---|
| Guides, practice, scam checker and game, problem fixing, notes, daily task, helper versions | Works |
| Word sizes, Read aloud, and Read pages aloud on every page (if the device has a voice for the language) | Works |
| Press and talk (microphone) | Every page. Finds guides, and understands "next", "go back", "home", "read aloud", "bigger words" and "stop". Works in browsers with speech recognition, such as Chrome, Edge and Safari. Needs an https:// address |
| Ten languages | Home page, main buttons and many guide titles. Steps, padlock labels and the sign-in page are in English |
| Password and MFA dashboard | Works. Saves only ticks, never passwords |
| Ask a question | Off |
| What is this on my screen? | Off, but still shows how to take a screenshot |
| Subscriptions | Page is there. Needs prices and payment links |

The items marked "Off" need AI. They worked inside Claude because Claude supplied
it. To switch them on here, a developer needs to add a small server that:

- keeps an AI provider's API key secret (**never put a key in these files**),
- limits how often each visitor can ask, because every question costs you money,
- answers the calls now made through `window.claude` in `js/app.js`,
  `js/screen.js` and `js/languages.js`.

## Free and locked

`js/access.js` decides. `FREE` lists the starter guides, and `SAFE` lists safety
guides that sit in other groups. Add a guide's short name from `js/guides.js` to
`FREE` to open it to everyone. Practice screens are all locked.

To make the lock real, you need:

1. A Stripe account for payments, and a membership service such as Memberstack for sign-in.
2. A developer to connect `isMember()` in `js/access.js` to that service and replace the
   pretend buttons (`pvfree`, `pvsub` and `pvpaid` in `js/app.js`).
3. The locked guides moved out of `js/guides.js` and `js/practice.js`, so they are sent
   only to people who have paid.
4. A web host that allows business use, and a private repository. Old versions stay in a
   public repository's history, so do not put guides you plan to sell in one.
5. The preview bar in `index.html` removed, along with the line that says `noindex`.

## Where to change things

| To change | Edit |
|---|---|
| Subscription prices and payment links | `js/plans.js` |
| What is free and what is locked | `js/access.js` |
| Guides and topics | `js/guides.js` |
| Practice screens, scam game, app list, tech words | `js/practice.js` |
| Everyday problems | `js/problems.js` |
| Helper tips | `js/helper.js` |
| Which choices sit under each main button | `js/menus.js` |
| Languages | `js/languages.js` |
| Help lines and page layouts | `js/app.js` |
| Colours and sizes | `css/styles.css` |
| Logo | Replace `globe.png` (top of page) or `logo.png` (bottom), keeping the same file name |
| Name and footer | `index.html` |
| Free sample guide | `sample-spot-an-online-scam.pdf`, and `sample-1.png` to `sample-5.png` for its pages |

Do not add the full subscriber guides here. In a public repository, anyone can open them.

If you change a button's English wording, change the same words in the `K` list
in `js/languages.js`, or its translations will stop showing.

The script files must stay in the order listed in `index.html`.

## Before launch

- Test the guides on real phones. Menu names differ between models.
- Check the help line numbers and opening hours, and keep checking them.
- Have fluent speakers review the translations. They were made by AI.
- Add a privacy page and subscription terms, including how to cancel.

## Privacy

Word size, language, progress and "My important notes" are saved only in the
visitor's own browser. The page loads its typeface from Google Fonts.
When someone uses Press and talk, their browser turns the sound into words. It may
send the sound to the browser's maker to do this, so say so in your privacy page.

Do not add a page that stores passwords. Browser storage on a website is not a safe
place for them. The dashboard sends people to their own device's password manager.

## Licence

No licence is included, so by default others may not reuse this code. Add a
`LICENSE` file if you want to allow it.
