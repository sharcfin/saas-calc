# Data and Security Policy

**Sheena's SaaS + AI Efficiency Calculator**
Version 1.8 · Effective December 22, 2026 · Applies to www.calc.sharc.ai and the calculator's public source code.

## Summary

Your entries and calculations stay in your browser by default. There is no account or server-side financial database. If you choose Email results, your email address and the Board summary you review, including company name, financial results and any management outlook, pass through our hosted email action and Resend to your verified inbox. No CSV file or full input dataset is sent. Lovable counts basic visits without cookies or identifying you. With your consent, Google Analytics also measures page visits and dashboard actions using analytics cookies. It never includes your figures, company name, or file contents. You can erase everything the calculator stores at any time.

## Who is responsible

The calculator is built and operated by Sharc AI, Inc. ("we"), Austin, Texas, USA. For privacy questions or requests, email security@sharc.ai.

The calculator is intended for users in the United States. It is not offered as a product or service to people outside the United States, and we do not target them. If you use it from another country, this policy still describes what we do with your data.

## What the calculator handles

Everything you enter is stored in your browser's local storage on your own device, under keys beginning with `saic:`. Only someone using your browser profile can access these local entries. We do not receive your local dataset. The optional Email results action shares only the summary you review and your email address for delivery, as described below.

| Data | Where it lives | Who can see it | How long it stays |
| --- | --- | --- | --- |
| Financial figures you enter or import (ARR, revenue, spend, cash, headcount, customers) | Your browser's local storage | You, on that device and browser | Until you reset, clear your browser storage, or remove the browser |
| Company name you type | Your browser's local storage | You | Same as above |
| CSV files you import | Read in your browser and converted to figures; the file itself is never stored or sent | You | Discarded after import |
| Settings: ARR stage, selected sample company, theme, intro preference, Sharc prompt dismissals | Your browser's local storage | You | Until you clear your browser storage |
| Board summary and CSV exports | Generated in your browser and saved wherever you choose | You, and anyone you share the file with | Under your control |
| Optional result emails | Our hosted email action, Resend, and your email provider | You, authorized recipients, and the sender through its Resend account | Our app does not save the email address or summary in a database; provider and mailbox retention apply |

Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days. Local storage keeps your calculator entries and settings and saves your analytics choice. After you accept analytics, Google may set first-party `_ga` and `_ga_*` cookies to distinguish browsers and sessions. We configure their lifetime to 12 months, subject to browser limits.

## What leaves your browser

Ordinary calculator requests do not contain your figures, company name, or file contents. The only financial-sharing exception is Email results, which you must explicitly authorize.

| What | Sent to | Contains | Why |
| --- | --- | --- | --- |
| Page requests | Our hosting provider, Lovable | Standard web request data: the page requested, your IP address, browser type | To deliver the site and keep it secure |
| Anonymous usage events | Lovable's built-in analytics | The pages visited, where you came from, your country, browser, operating system and device type, time on page, page speed, errors, clicks, calculator action names (for example, `csv_imported` or `summary_downloaded`) with whether you were viewing sample data or your own, and outbound booking and note action names with their placement. No cookies, nothing stored on your device, no IP address kept, no persistent identifier. | To understand which features are used |
| Consented analytics | Google Analytics | Page visits, browser and device details, referrer, approximate location, and fixed dashboard action names with sample-status booleans. Analytics cookie identifiers distinguish browsers and sessions. No financial inputs, company names, CSV contents or summary text. | To understand which pages attract visitors and how the dashboard is used |
| Error reports | Lovable's error reporting | The error message, technical stack trace, and page path | To find and fix bugs |
| Optional result email | Our hosted email action, then Resend and your email provider | Your email address and the reviewed Board summary, including financial results, company name and management outlook | To send the results you explicitly request |

We ask every visitor before enabling optional analytics. We record clicks and other actions only after you accept. If your browser sends a Global Privacy Control signal, we never record them. Google Analytics does not load before you accept. You can change your choice through **Cookie settings** on every page. Your choice is saved in your browser for 6 months after you reject and 12 months after you accept.

We count basic visit statistics for every visitor, whatever you choose on our cookie banner: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you. Lovable's analytics stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors. It also records referrer, country, browser, operating system and device type. After acceptance it records clicks and the fixed calculator and outbound action events listed above. Lovable collects this data for us. [Lovable's privacy policy](https://lovable.dev/privacy) explains how it handles it.

Google receives consented usage data and processes it as described in [Google's privacy policy](https://policies.google.com/privacy) and [Google Analytics' data safeguards](https://support.google.com/analytics/answer/6004245). Google Analytics retention depends on the settings of our Google Analytics property; we have not verified those settings here.

If you choose to book a call or request information, you leave the calculator and enter your details on Reevo's booking page or information request form, which process them under their own privacy policies. The calculator never shares your figures with these tools. These optional pages receive only the details you choose to enter there and fixed campaign parameters that identify the link placement; the calculator never pre-fills them with your inputs.

Email results is optional and never gates the calculator. First, we send a fixed verification code email without financial results. Enter the code and choose **Send results** to send the reviewed summary to that same address. Codes expire after 10 minutes. Closing the form clears its in-memory email fields. Email addresses, codes, and summaries are excluded from usage events and application diagnostics.

Resend lets the sender view recipient details and email content in its account, as described in [Resend's email dashboard documentation](https://resend.com/docs/dashboard/emails/manage-emails). Resend processes email data under its [privacy policy](https://resend.com/legal/privacy-policy). We have not verified this account's provider retention settings. Your email provider also handles the delivered message under its own terms.

Fonts and calculator files are self-hosted. After analytics consent, the Google tag loads from Google and sends measurement requests to Google. Links to the booking page, the contact form, and GitHub take you to those sites, which have their own policies.

## What we never do

- Upload your input dataset or CSV files. We send financial results and company name only in a reviewed result email you explicitly authorize.
- Require an account, email address, or login to use the calculator. Email results, booking and info requests are optional.
- Use advertising trackers, sell data, or share it with data brokers.
- Send your data to an AI model. Every calculation, read, and board summary is produced by fixed rules running in your browser.
- Combine usage events with any other information to identify you.

## Legal basis

For visitors in the European Economic Area, the United Kingdom, and Switzerland:

- **Hosting, security, and error reports:** our legitimate interest in delivering a working, secure site.
- **Anonymous usage events:** our legitimate interest in understanding which features are useful, limited to cookie-free events with no stored identifiers.
- **Optional analytics cookies and actions:** your consent, which you may withdraw in Cookie settings.
- **Data you enter:** stays on your device unless you explicitly authorize emailing the reviewed summary.
- **Optional result emails:** your consent to verification and delivery, given separately from analytics consent. You may cancel before sending; once sent, an email cannot be recalled by the calculator.

## Retention

- Hosting request logs: up to 90 days, under our hosting provider's standard log retention.
- Usage events and error reports: kept only as long as needed to understand feature use and to diagnose and fix errors, under our hosting provider's retention schedule, and deleted or de-identified after that. Detailed analytics: 90 days; daily summaries: one year.
- Your figures and settings: stored in your browser until you reset the calculator or clear browser storage. We do not save your input dataset on a server.
- Optional email delivery: the app processes your email address and summary for delivery without saving them in a database. Resend stores email details and content according to its retention settings, which we have not verified; delivered copies remain under your email provider's retention. Verification tickets expire after 10 minutes.

## International transfers

Our hosting provider, Lovable, and its subprocessors may process request data in the United States. Optional email delivery also involves Resend and your email provider; their processing locations and safeguards are described in their own policies, and we have not independently verified them. These transfers are protected by the European Commission's Standard Contractual Clauses and the UK Addendum, as set out in Lovable's Data Processing Agreement. A list of Lovable's subprocessors is available at [trust.lovable.dev/subprocessors](https://trust.lovable.dev/subprocessors).

## Your rights

Depending on where you live, you may have the right to access, correct, delete, or restrict the processing of personal data we hold about you, to object to processing based on legitimate interests, and to data portability. By default, the only personal data we may hold is the request, usage, and error data described above. If you choose Email results, email recipient details and summary content are also processed for delivery and can be viewed in our Resend account. To make a request, email security@sharc.ai. If you are in the EEA, UK, or Switzerland, you also have the right to lodge a complaint with your local data protection authority.

## Your controls

- **Erase your data:** on the Inputs screen, choose **Reset to sample**. This replaces your figures with the sample company. To remove every setting as well, clear this site's data in your browser settings.
- **Keep nothing at all:** use a private or incognito window. Your entries disappear when you close it.
- **Take your data with you:** **Export CSV** on the Inputs screen saves your figures as a file on your device.
- **Shared computers:** anyone using the same browser profile can see what you entered. Reset or use a private window when you finish.

## Security practices

| Area | Practice |
| --- | --- |
| Architecture | Financial calculations and entries stay in the browser; no financial database or user accounts. Optional email delivery uses a server-side Resend secret and a signed, expiring recipient-verification ticket. No email address or summary is saved in an application database. |
| Transport | The site is served only over HTTPS, with strict transport security, clickjacking protection, and a restrictive content security policy. |
| Code transparency | The full source code is public on [GitHub](https://github.com/sharcfin/baby-sharc) so anyone can verify these claims. The code is source-available, all rights reserved; reuse requires written approval. |
| Calculation integrity | Every metric is a documented formula, tested against independently computed expected values for three sample companies. Tests run automatically on every code change. |
| Data validation | Imports are checked before any metric is shown: missing columns, duplicate months, blank required values, and reconciliation gaps are rejected or flagged. |
| Dependencies | Third-party packages are scanned for known vulnerabilities, and high or critical findings are fixed before release. |
| Secrets | The repository holds no credentials. Secret scanning blocks any commit that contains one. |
| Change history | Every change to formulas, data handling, or this policy is recorded in the public changelog and decision log. |

## Service providers

| Provider | Role | What it receives |
| --- | --- | --- |
| [Lovable](https://lovable.dev) | Hosting, cookie-free usage analytics, error reporting | Page requests, anonymous action events, error messages |
| [Google](https://policies.google.com/privacy) | Consented page and dashboard analytics | Usage data and analytics cookie identifiers, never financial inputs |
| [Resend](https://resend.com/legal/privacy-policy) | Optional recipient verification and result email delivery | Recipient email address, verification email, and the reviewed summary only when you request it |
| [GitHub](https://github.com) | Public source code hosting | Nothing from the calculator; only visitors who open the repository |
| [Reevo](https://reevo.ai) | Booking time with Sheena and contact requests, used only if you choose to book or request | Only the details you enter on its separate booking page or form; nothing from the calculator |

## Reporting a security issue

If you find a vulnerability, email **security@sharc.ai** with a description and steps to reproduce. Please do not open a public GitHub issue for security problems. We acknowledge reports within 3 business days and share what we found and fixed.

## Changes to this policy

We will update this policy whenever the calculator's data handling changes, record each change in the changelog, and update the version and date at the top. A change that sends any new kind of data off your device will be stated plainly here before it ships.

## Contact

Questions about this policy or your data: **security@sharc.ai**.

*This policy describes the free calculator only. Sharc AI, Inc.'s other products and services are covered by their own agreements.*
