# alldomainschecker — Allocation checker (concise)

Checks `https://alldomains.id/api/claim-info/<WALLET>` for a list of wallets and prints `tokenAllocation` and `isInTop10`.

---

## Requirements

* Node.js 18+
* `got` (listed in `package.json`)

---

## Quick start

```bash
git clone https://github.com/soldebug/alldomainschecker.git
cd alldomainschecker
npm install
```

Add to `package.json` if not present:

```json
{
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "debug": "node --inspect index.js"
  },
  "dependencies": {
    "got": "^14.4.9"
  }
}
```

Run:

```bash
npm start
# debug
npm run debug
```

---

## Usage

1. Open `index.js` and set the `wallets` array.
2. If you have plain text (one address per line), convert it to a JSON array using the online tool: [https://static.decontextualize.com/lines-to-json](https://static.decontextualize.com/lines-to-json)
3. Run the script.

Example output:

```
1 3bda... - tokenAllocation: 284, isInTop10: true
1 GT2z... - tokenAllocation: null, isInTop10: false
```

---

## Notes

* The script uses `got` with `responseType: 'json'`, timeout and retries configured in `got.extend`.
* If you need to process a single address, pass it as an array with one string.

---
