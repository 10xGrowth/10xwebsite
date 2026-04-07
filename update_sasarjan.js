const fs = require('fs');
const path = require('path');

const files = [
  "apps/sasarjan/src/app/myprofile/page.tsx",
  "apps/sasarjan/src/app/dashboard/settings/page.tsx",
  "apps/sasarjan/src/app/dashboard/bookmarks/BookmarksWrapper.tsx",
  "apps/sasarjan/src/app/dashboard/my-posts/MyPostsWrapper.tsx",
  "apps/sasarjan/src/app/dashboard/my-journeys/MyJourneysWrapper.tsx",
  "apps/sasarjan/src/app/dashboard/DashboardWrapper.tsx",
  "apps/sasarjan/src/app/dashboard/billing/page.tsx",
  "apps/sasarjan/src/app/dashboard/activity/ActivityWrapper.tsx"
];

for (const file of files) {
  const fullPath = path.join('C:\\10xwebsites', file);
  if (!fs.existsSync(fullPath)) continue;
  
  let content = fs.readFileSync(fullPath, 'utf8');

  // Simple string replace for the ones passing profileSwitcher
  content = content.replace(
      /profileSwitcher=\{<ProfileSwitcher \/>\}/g,
      'profileSwitcher={<ProfileSwitcher />}\n      headerActions={<NotificationBell />}'
  );
  
  // Simple string replace for the ones passing menuItems inline
  content = content.replace(
      /<DashboardLayout menuItems=\{menuItems\}>/g,
      '<DashboardLayout menuItems={menuItems} headerActions={<NotificationBell />}>'
  );

  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`Updated props in: ${file}`);
}
