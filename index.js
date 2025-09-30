import got from "got";

const parserAllDomains = got.extend({
  responseType: "json",
  headers: { Accept: "application/json", "User-Agent": "my-bot/1.0" },
  timeout: { request: 8000 },
  retry: {
    limit: 3,
    methods: ["GET"],
    statusCodes: [429, 502, 503, 504],
    calculateDelay: ({ attemptCount, retryOptions, error, response }) => {
      if (response && response.headers["retry-after"]) {
        const ra = Number(response.headers["retry-after"]);
        if (!Number.isNaN(ra)) return ra * 1000;
      }
      return Math.min(1000 * Math.pow(2, attemptCount - 1), 5000);
    }
  }
});

async function fetchWithGot(wallet) {
  const url = `https://alldomains.id/api/claim-info/${wallet}`;

  try {
    const res = await parserAllDomains.get(url);
    return { wallet, ok: true, status: res.statusCode, data: res.body };
  } catch (error) {
    console.log(error);
  }
}

export async function processWalletsGot(wallets) {
  const tasks = wallets.map(wall => fetchWithGot(wall));

  return Promise.all(tasks);
}

// replace the wallets here ( help site - https://static.decontextualize.com/lines-to-json )
const wallets = [
  'GT2zuHVaZQYZSyQMgJPLzvkmyztfyXg2NJunqFp4p3A4',
  '3bdaimzrgpk3oGXSBKVE6zcRQrybsimd4razUP93vvoq',
];

const results = await processWalletsGot(wallets);
results.forEach((r, idx) => {
  if (r.ok && r.data) {
    const ta = r.data.tokenAllocation ?? 'null';
    const top = r.data.isInTop10 ?? false;
    console.log(`${idx + 1} ${r.wallet} - tokenAllocation: ${ta}, isInTop10: ${top}`);
  } else {
    console.log(`${idx + 1} ${r.wallet} - error: ${r.error ?? r.status ?? 'unknown'}`);
  }
});
