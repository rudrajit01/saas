# Fix Login Route Not Found Issue

## Steps:
- [x] 1. Update frontend/src/services/api.js baseURL from '/_/backend' to '/api' ✅ **DONE**
- [x] 2. **Start backend** (Windows CMD):
     ```
     cd backend
     npm start
     ```
     Check console for "MongoDB Connected" and "Server running on port 5001" ✅ **Backend confirmed running**
- [ ] 3. **Restart frontend dev server** (`cd frontend && npm run dev`) to apply proxy fix
- [ ] 4. Test **login/register** in browser
- [ ] 5. If still fails, copy browser console/server errors
