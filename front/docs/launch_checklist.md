# Launch Checklist: MES Front-End

## Pre-Launch Verification

### Functional Testing

- [ ] **Login/Signup**: Verify user creation and authentication flow.
- [ ] **Dashboard**: Ensure KPI data loads correctly (mock or real).
- [ ] **Navigation**: Test all sidebar links and protected routes.
- [ ] **Error Handling**: Verify user feedback (toasts/alerts) on API failures.

### UI/UX Polish

- [ ] **Responsive Check**: Verify layout on Mobile (375px), Tablet (768px), and Desktop (1440px).
- [ ] **Cross-Browser**: Test on Chrome, Edge, Firefox, Safari.
- [ ] **Loading States**: Ensure spinners/skeletons appear during data fetch.

### Performance

- [ ] **Build Optimization**: Run `npm run build` and check bundle size.
- [ ] **Lighthouse Score**: Run audit (Target > 90 on Performance, Accessibility).

### Security & Compliance

- [ ] **HTTPS**: Ensure deployment environment serves over SSL.
- [ ] **Token Storage**: Verify tokens are cleared on logout.
- [ ] **Input Validation**: Check for client-side validation on all forms.

## Deployment

- [ ] **Environment Variables**: Verify `VITE_API_BASE_URL` is set for production.
- [ ] **Nginx Config**: Ensure correct routing for SPA (`try_files $uri /index.html`).
- [ ] **Smoke Test**: Perform a live login test after deployment.

## Post-Launch

- [ ] **Monitoring**: Check server logs (nginx) for 404s/500s.
- [ ] **Feedback**: Collect initial user feedback.
