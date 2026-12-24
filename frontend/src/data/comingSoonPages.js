// Website pages that are not rebuilt in React yet. Each one shows ComingSoonPage.
// When a page is rebuilt, remove it from this list and give its address the new page in App.jsx.
// docs/changes/018-no-links-to-blade.md
export const comingSoonPages = [
  {
    path: '/dashboard',
    title: 'Your dashboard',
    text: 'You are logged in. Your dashboard is being rebuilt in the new design and will be here soon.',
  },
  {
    path: '/contact',
    title: 'Contact us',
    text: 'The contact page is being rebuilt in the new design and will be here soon.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy policy',
    text: 'The privacy policy page is being rebuilt in the new design and will be here soon.',
  },
  {
    path: '/events/:id',
    title: 'Event details',
    text: 'The full event page is being rebuilt in the new design and will be here soon.',
  },
  {
    path: '/forgot-password',
    title: 'Forgot your password?',
    text: 'Password reset is being rebuilt. Until then, please ask a club admin to reset your password.',
  },
]
