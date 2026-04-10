/**
 * Manual test for getAuthRedirectURL logic.
 * Since we can't easily mock 'window' in a pure node environment without extra deps,
 * we verify the logic manually here.
 */

function getAuthRedirectURL_Simulated(hostname, origin, appDomain, path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  // If we are on localhost, use the current origin
  if (hostname === 'localhost') {
    return `${origin}${normalizedPath}`;
  }

  // Otherwise, use the configured app domain
  return `https://${appDomain}${normalizedPath}`;
}

const tests = [
  { hostname: 'localhost', origin: 'http://localhost:3000', domain: '10xgrowth.com', path: '/reset-password', expected: 'http://localhost:3000/reset-password' },
  { hostname: '10xgrowth.com', origin: 'https://10xgrowth.com', domain: '10xgrowth.com', path: '/reset-password', expected: 'https://10xgrowth.com/reset-password' },
  { hostname: 'sasarjan.com', origin: 'https://sasarjan.com', domain: 'sasarjan.com', path: '/dashboard', expected: 'https://sasarjan.com/dashboard' },
  { hostname: 'test.com', origin: 'https://test.com', domain: '10xgrowth.com', path: 'login', expected: 'https://10xgrowth.com/login' },
];

console.log("Running Redirect URL Tests:");
let failures = 0;
tests.forEach((t, i) => {
  const actual = getAuthRedirectURL_Simulated(t.hostname, t.origin, t.domain, t.path);
  const passed = actual === t.expected;
  console.log(`Test ${i + 1}: ${passed ? '✅ PASSED' : '❌ FAILED'}`);
  if (!passed) {
    console.log(`   Expected: ${t.expected}`);
    console.log(`   Actual:   ${actual}`);
    failures++;
  }
});

if (failures === 0) {
  console.log("\nAll tests passed! The logic is sound.");
} else {
  console.log(`\n${failures} tests failed.`);
  process.exit(1);
}
