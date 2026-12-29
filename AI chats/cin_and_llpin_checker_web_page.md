---
title: "CIN and LLPIN checker web page"
source: "https://claude.ai/chat/a9dbdbdd-a2dd-3ae5-8027-0a63c3a4f881"
model: "claude-sonnet-5-6"
exported: 2026-12-29
---

# Human — Dec 29, 2026, 5:07 PM

Listen to me very carefully. i need you to build the given project in a web page form with all the given details. pay very close attention to the accuracy, page format and styling.  Make it look like a graphic designer made it. 
/frontend-design-anthropic:frontend-design-anthropic 
/landing-page-design 
/antialgorithm 
The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

* Valid or not (and if not, exactly what is wrong)
* Company or LLP
* Listed or unlisted
* State
* Year of incorporation
* Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

IMPORTANT: Im giving you the marking blueprint, build the page so it gets the maximum score possible. 
AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

* How clear and pleasant it is to use, the first time, with no instructions
* Layout, typography, spacing and colour
* How it looks and works on a phone as well as on a laptop
* What it shows when the input is empty, wrong, or very long


Make the web page EXACTLY how is said using creative liberty for page designing. Use as less tokens possible but make it as optimum as possible. and strictly follow the instructions and make no mistakes

# Claude — Dec 29, 2026, 5:10 PM

I'll read the design guides you named, check the CIN format against sources, then build and test the page.

I built your CIN and LLPIN checker and created it as an [artifact](https://claude.ai/artifact/1DhnwNL8mavmKvG8AyikmX). The parser tests pass, and there's no sideways scrolling at phone or laptop width.

**What it does**
- Each entry gets a verdict, company or LLP, listing, state, year and type. The 21 characters are colour coded by field.
- Errors are explained and marked on the exact characters. O/0 and I/1 mix-ups get a one-click fix.
- It handles empty, wrong and very long input, flags repeats, filters results and copies them as CSV.

**To put it online for the judges**
The artifact is private until you share it. For a public free host, unzip `cin-checker.zip` and drag the folder onto https://app.netlify.com/drop, then sign in to keep the site. Open the live link on your phone and try the sample before submitting.

**Before you submit**
- **AI steering (35 points):** this depends on what you can show and explain. Test real CINs from the MCA portal, ask me to fix or change what you find, and keep that trail. Be ready to explain the decisions listed in the README.
- **Accuracy:** I checked the structure and company type codes against secondary guides, not an official MCA specification. The state codes are from my own knowledge. A "Valid" result means the number is well formed, not that the company exists.
- **LLPINs:** they don't encode a state or year, so the page says so rather than guessing.

# Human — Dec 29, 2026, 5:20 PM

> **Attachment: excerpt_from_previous_claude_message.txt · txt · 121 B**
>
> The state codes are from my own knowledge. A "Valid" result means the number is well formed, not that the company exists.

why can we not know if the company exists or not? can we not make it possible in our web page. just gimme answer make no changes yet

# Claude — Dec 29, 2026, 5:20 PM

**A CIN only describes a number's format.** It has no check digit and nothing in it proves it was ever issued. You can invent a number that passes every rule. To know whether a company exists, the page has to look it up in Ministry of Corporate Affairs (MCA) records, and our page only reads the text you paste.

**Yes, we can add that.** data.gov.in publishes MCA company data with a free, self-serve API key, and you can look a company up by CIN. A found record can show the company name, status (such as Active or Strike Off), registered address and capital.

The catches:

- **It isn't live.** A December 2026 check found the data last updated on 13 October 2026, with the newest incorporation from December 2025. "Not found" must therefore not be shown as "doesn't exist".
- **It needs a small backend.** A serverless function on Vercel or Netlify would keep the API key hidden. GitHub Pages alone can't do that.
- **The privacy line must change.** CINs would be sent out for lookup, so "Nothing is uploaded" would no longer be true.
- **Long lists need limits.** Lookups would have to be queued or capped.
- **LLPs may not be covered.** This is a company dataset, so I'd test LLPINs before promising anything.

I'd add it as an optional **"Check MCA records"** button. The instant format check stays as it is, and each card can then show "Found: name, status" or "Not found in this snapshot". It would likely strengthen your functionality and architecture marks. You'd need to create the data.gov.in key yourself.

# Human — Dec 29, 2026, 5:22 PM

so in short, does the given prompt require it and can we add it?

# Claude — Dec 29, 2026, 5:22 PM

**No, it isn't required.** The task asks whether each number is valid, what's wrong with it, and what it means, and all of that comes from the format. It never asks you to confirm that the company exists.

**Yes, we can add it,** as an optional button with a small backend and a free data.gov.in API key. I'd only do it if you have time to test it properly, because a failed or misleading lookup could cost more marks than the extra feature earns.

# Human — Dec 29, 2026, 5:26 PM

look at the initial prompt again it has a company and llp bullet point. what do you show for the company or llp?

# Claude — Dec 29, 2026, 5:26 PM

**The bullet asks which kind of entity it is, not its name, and the page already shows that.**

| Input | What the card shows |
|---|---|
| `L17110MH1973PLC019786` | Entity: **Company** |
| `AAA-1234` | Entity: **LLP** |

Each card's header also says "company" or "LLP", including for invalid numbers where the kind is recognisable. Random text like `hello` gets neither, since guessing would be wrong. The **Companies** and **LLPs** filters and the CSV's Entity column show the same split.

# Human — Dec 29, 2026, 5:27 PM

okay.
change the web page design. Why is it so minimalist. Keep it corporate but a bit creative and interesting
/antialgorithm 
/frontend-design-anthropic:frontend-design-anthropic /scrolltide-ai-studio /ui-ux-pro-max:ui-ux-pro-max 
and strictly do not make any changes in the fucntioning of the app.

# Claude — Dec 29, 2026, 5:28 PM

I'll read the two new design guides, then restyle the page without touching the app's logic.

I redesigned the [artifact](https://claude.ai/artifact/1DhnwNL8mavmKvG8AyikmX) to look like a corporate filing desk with more character:

- A deep navy header with a certificate-style security pattern, a gold "check it" stamp and a raised input sheet.
- Six colour blocks for the CIN fields, which slide into place as you scroll in supporting browsers.
- Result cards with stamp-style verdicts, plus a bolder tagline band, FAQ layout and closing panel.

**How the app works is unchanged.** `app.js` and `cin.js` are identical to before, and only `index.html` and `style.css` were edited. The parser tests pass, and there's no sideways scrolling at phone or laptop width.

If you've already uploaded the old version to Netlify, upload the folder from the new `cin-checker.zip` to replace it.

# Human — Dec 29, 2026, 5:33 PM

okay this loops good. how do i upload it to netlify. tell me step by step

# Claude — Dec 29, 2026, 5:33 PM

Sign in to Netlify **before** you upload. Drops made while signed out are protected with a temporary password until you claim them.

1. **Download** `cin-checker.zip` (the latest one).
2. **Unzip it.** On Windows, right-click and choose **Extract All**. On a Mac, double-click it.
3. **Open the folder** and check that `index.html` is directly inside, not in another subfolder.
4. **Sign up or log in** at https://app.netlify.com. The free plan is enough, and signing in with GitHub or Google is quickest.
5. **Go to** https://app.netlify.com/drop.
6. **Drag the whole folder** onto the upload box, then wait for your `something.netlify.app` link.
7. **Rename it (optional).** In the project's settings, change the site name to something like `akshatya-cin-checker`.
8. **Test it in a private window.** It should open without any password or login. Click **Try a sample**, and check it on your phone too. If it asks for a password, look under the project's visitor access or password protection settings.

**To update it later,** open the same project, go to its **Deploys** page and drag the new folder onto the upload area there. This keeps the same link, which matters once you've submitted it.

If any screen looks different from these steps, send me a screenshot.

# Human — Dec 29, 2026, 5:42 PM

how to test it in mac and phone? what do i do and how do i copy the link

# Claude — Dec 29, 2026, 5:43 PM

**Copy the link**
1. In Netlify, open your project and click the `netlify.app` link near the top.
2. In the browser, press **Command + L**, then **Command + C**.

**Test on your Mac**
Open a private window (**Command + Shift + N** in Safari or Chrome), paste with **Command + V** and press **Return**. Then check:

| Do this | You should see |
|---|---|
| Click **Try a sample** | 6 results: 3 valid, 3 not valid, 4 companies, 2 LLPs |
| Click the **Use U749…** button | That entry turns valid |
| Click **Not valid**, then **LLPs** | The list filters |
| Click **Clear**, then **Check numbers** | A message saying the box is empty |
| Type `hello` and check | A "Not valid" card explaining why |
| Click **Copy as CSV**, then paste into Notes | Your results as comma-separated text |

**Test on your phone**
1. Send yourself the link on WhatsApp or email. With an iPhone, you can also copy on the Mac and paste on the phone if Universal Clipboard is set up.
2. Open it in a private tab.
3. Tap **Try a sample** and scroll to the bottom. Nothing should slide sideways, and all text and buttons should be readable.
4. Rotate the phone and check again.

Finally, try a few real CINs from company invoices or websites, and compare the state, year and type with the MCA portal. If anything looks wrong, send me a screenshot.

# Human — Dec 29, 2026, 5:46 PM

on brave private window in mac, it says private window and asks me to login in netlify

# Claude — Dec 29, 2026, 5:46 PM

**Check which address you copied.** This is the quickest thing to rule out.

- `https://app.netlify.com/...` is **your private dashboard**, so it always asks you to log in.
- `https://something.netlify.app` is **your public website**. This is the one to test and submit.

**To get the public link:** in your normal window, open the project in Netlify and click the green or underlined link ending in `.netlify.app`. When your checker opens in a new tab, press **Command + L**, then **Command + C**. Paste that into the private window.

**If the `.netlify.app` link also asks you to log in,** the site is protected:

1. Open the project in Netlify.
2. Go to **Project configuration** (it may be called **Site configuration**).
3. Find **Visitor access**, or **Password protection**.
4. Turn protection off, or set it to public, and save.
5. Reload the link in a new private window.

Don't submit the link until it opens in a private window without asking for anything, because the judges will see exactly what that window shows. If it still asks, send me a screenshot that includes the address bar.

# Human — Dec 29, 2026, 5:50 PM

I'm just not getting this notify thing. I'm not able to upload it because it says that I need to open a version for that, but it's not showing me any version. And when I get into the version option, except for the live option, it still shows the same message, not showing me an option to upload it. Or I'm not seeing what are you saying, because I am pasting this link of the site and this is still showing private window and I need to log into Netlify for this.https://akshatya-cin-checker.netlify.app

# Claude — Dec 29, 2026, 5:50 PM

Leave Netlify and use **GitHub Pages**. It's also free, the task names it, and visitors don't need to log in to a public Pages site.

1. Log in at https://github.com (or sign up).
2. Go to https://github.com/new. Name the repository `cin-checker`, choose **Public**, tick **Add a README file**, and click **Create repository**.
3. Click **Add file**, then **Upload files**.
4. On your Mac, open the unzipped `cin-checker` folder, press **Command + A**, and drag **the files themselves** (not the folder) onto the page. It's fine that this replaces the README.
5. Click **Commit changes**.
6. Open the repository's **Settings**, then **Pages** in the left menu.
7. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
8. Wait a few minutes and refresh that page. Your link will appear, like `https://YOUR-USERNAME.github.io/cin-checker/`.

Open that link in a Brave private window. The private window label is normal; you should see the checker with no login box.

If you get stuck, send me a screenshot of the screen you're on. I couldn't open your Netlify link from here, so a screenshot of its message would also show what's blocking it if you'd rather stay with Netlify.

# Human — Dec 29, 2026, 6:00 PM

yayyy done. thank youuuuuu

# Claude — Dec 29, 2026, 6:00 PM

Yay, you did it! 🎉 Before you submit, open the link once on your phone using mobile data and tap **Try a sample**. If you see 6 results, you're good to go. All the best for the interview shortlist!

# Human — Dec 29, 2026, 7:03 PM

rmemeber this project in detail

# Claude — Dec 29, 2026, 7:03 PM

This project covers the task and marking scheme, your design preferences, what's in the build, and where deployment stands. When you want to prepare for the interview, I can walk you through how `cin.js` validates each field so you can explain it confidently.

