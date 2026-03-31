import { readAppConfigs } from "@/lib/config-reader";
import { AppWindow, Check, X, Globe, Mail, ExternalLink } from "lucide-react";

export default function AppsPage() {
  const configs = readAppConfigs();
  const allFeatureKeys = Array.from(
    new Set(configs.flatMap((c) => Object.keys(c.features)))
  ).sort();

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <AppWindow className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">App Configurations</h1>
          <p className="text-sm text-muted-foreground">
            {configs.length} apps in the monorepo
          </p>
        </div>
      </div>

      {/* App Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {configs.map((app) => (
          <div
            key={app.slug}
            className="bg-card border border-border rounded-lg p-5 space-y-3"
          >
            <div>
              <h2 className="text-lg font-semibold">{app.name}</h2>
              <div className="text-xs text-muted-foreground font-mono">{app.slug}</div>
            </div>

            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Globe className="h-3.5 w-3.5 shrink-0" />
                <span>{app.domain}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span>{app.email}</span>
              </div>
            </div>

            {/* Feature badges */}
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(app.features).map(([key, val]) => (
                <span
                  key={key}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                    val.enabled
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-500"
                  }`}
                >
                  {val.enabled ? (
                    <Check className="h-2.5 w-2.5" />
                  ) : (
                    <X className="h-2.5 w-2.5" />
                  )}
                  {key}
                </span>
              ))}
            </div>

            {/* Nav Links */}
            <div>
              <div className="text-xs font-medium text-muted-foreground mb-1">Nav Links</div>
              <div className="flex flex-wrap gap-1">
                {app.navLinks.map((link) => (
                  <span
                    key={link.href}
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-accent/50 rounded text-[11px] text-muted-foreground"
                  >
                    {link.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Feature Comparison Table */}
      {configs.length > 0 && (
        <div>
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
            Feature Comparison
          </h2>
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-4 py-2.5 font-medium text-muted-foreground">Feature</th>
                  {configs.map((app) => (
                    <th key={app.slug} className="text-center px-4 py-2.5 font-medium">
                      {app.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {allFeatureKeys.map((feature) => (
                  <tr key={feature} className="hover:bg-accent/30 transition-colors">
                    <td className="px-4 py-2 font-mono text-xs">{feature}</td>
                    {configs.map((app) => {
                      const f = app.features[feature];
                      return (
                        <td key={app.slug} className="text-center px-4 py-2">
                          {f?.enabled ? (
                            <Check className="h-4 w-4 text-green-500 inline-block" />
                          ) : (
                            <X className="h-4 w-4 text-gray-400 inline-block" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {/* Extra rows for basic info */}
                <tr className="hover:bg-accent/30 transition-colors">
                  <td className="px-4 py-2 font-mono text-xs">domain</td>
                  {configs.map((app) => (
                    <td key={app.slug} className="text-center px-4 py-2 text-xs text-muted-foreground">
                      {app.domain}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-accent/30 transition-colors">
                  <td className="px-4 py-2 font-mono text-xs">nav links</td>
                  {configs.map((app) => (
                    <td key={app.slug} className="text-center px-4 py-2 text-xs text-muted-foreground">
                      {app.navLinks.length}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {configs.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <p>No app configurations found</p>
        </div>
      )}
    </div>
  );
}
