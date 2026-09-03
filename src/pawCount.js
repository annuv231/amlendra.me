const NAMESPACE = "amlendra.me";
const KEY = "paws";
const LOCAL_FLAG = "amlendra-paws-visitor";
const BASE = `https://abacus.jasoncameron.dev`;

function formatCount(n) {
  return new Intl.NumberFormat("en-IN").format(n);
}

async function readCount(increment) {
  const path = increment ? "hit" : "get";
  const res = await fetch(`${BASE}/${path}/${NAMESPACE}/${KEY}`);
  if (!res.ok) throw new Error("counter failed");
  const data = await res.json();
  const value = data.value;
  if (typeof value !== "number") {
    if (!increment) return 0;
    throw new Error("counter empty");
  }
  return value;
}

export { formatCount, LOCAL_FLAG, readCount };
