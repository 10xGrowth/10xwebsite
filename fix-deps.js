const fs = require("fs"); const path = require("path"); const fg = require("fast-glob") || { sync: () => [] }; /* fallback if fast-glob missing */
const packages = fs.readdirSync("./packages");
packages.forEach(pkg => {
  const pkgPath = `./packages/${pkg}/package.json`;
  if (!fs.existsSync(pkgPath)) return;
  const data = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
  let changed = false;
  ["react", "react-dom", "next"].forEach(dep => {
    if (data.dependencies && data.dependencies[dep]) {
      const ver = data.dependencies[dep];
      delete data.dependencies[dep];
      data.peerDependencies = data.peerDependencies || {};
      data.peerDependencies[dep] = ver;
      data.devDependencies = data.devDependencies || {};
      data.devDependencies[dep] = ver;
      changed = true;
    }
  });
  if (changed) {
    fs.writeFileSync(pkgPath, JSON.stringify(data, null, 2) + "\n");
    console.log("Fixed", pkgPath);
  }
});

