# SparkLab Authentication System

## 🔐 Overview
The submission page is now protected with authentication. Only logged-in teams can access the submission portal.

## 🔑 Authentication Flow

### 1. **Login Required**
- Users must log in to access `/submit`
- Login page available at `/login`
- Navigation shows "Login" link when not authenticated
- Navigation shows "Submit" link when authenticated

### 2. **User Roles**
- **Team**: Can access submission portal (`/submit`)
- **Organizer**: Can access organizer dashboard (`/event/organizer`)

### 3. **Protected Routes**
- `/submit` - Only accessible to teams after login
- Redirects to `/login` if not authenticated
- Redirects to appropriate page based on user role

## 🛠 Technical Implementation

### Authentication Context
- Global state management with React Context
- Persistent login with localStorage
- Automatic logout functionality

### Protected Route Component
- Wraps protected pages
- Handles authentication checks
- Role-based access control
- Automatic redirects

### API Endpoints
- `POST /api/auth/login` - Team/organizer login
- `POST /api/auth/logout` - Logout (cleanup)

## 🎯 User Experience

### For Teams:
1. Visit the main site
2. Click "Login" in navigation
3. Enter team credentials
4. Get redirected to submission portal
5. See welcome message with team name
6. Access submission form
7. Logout when done

### For Organizers:
1. Login with organizer credentials
2. Get redirected to organizer dashboard
3. Manage teams and submissions

## 🔧 Database Schema

The authentication uses the existing `teams` table:
```sql
teams:
- id (primary key)
- username (unique)
- password_hash (encrypted)
- team_name
- role ('team' | 'organizer')
```

## 🔒 Security Features

### Password Security
- Passwords hashed with SHA-256 + salt
- Salt: "sparklab-event-2025"
- Hash verification on login

### Session Management
- JWT-like user object in localStorage
- No server-side sessions (stateless)
- Client-side authentication state

### Route Protection
- Server-side route protection
- Client-side navigation guards
- Role-based access control

## 📝 Creating Team Accounts

### For Organizers:
1. Access the database directly
2. Create team records with:
   ```sql
   INSERT INTO teams (username, password_hash, team_name, role) 
   VALUES ('team1', 'hashed_password', 'Team Name', 'team');
   ```
3. Use the `hashPassword()` function to generate password hashes

### Password Hashing (Node.js):
```javascript
import { hashPassword } from '@/lib/crypto';
const hashedPassword = hashPassword('team_password');
```

## 🔍 Authentication States

### Not Logged In:
- Navigation shows "Login" link
- `/submit` redirects to `/login`
- Can access public pages

### Logged In (Team):
- Navigation shows "Submit" link
- Can access `/submit`
- Welcome message with team name
- Logout button in submission page

### Logged In (Organizer):
- Redirected to organizer dashboard
- Cannot access team submission portal

## 🚀 Testing Authentication

### Test User Creation:
```javascript
// In browser console or API tool
const password = 'testpassword';
const hash = require('crypto').createHash('sha256').update(password + 'sparklab-event-2025').digest('hex');
console.log('Hash:', hash);
```

### Test Login:
1. Create test team in database
2. Visit `/login`
3. Enter credentials
4. Should redirect to `/submit`

## 📊 Monitoring & Debugging

### Check Authentication:
- Open browser dev tools
- Check localStorage for 'sparklab_user'
- Monitor network requests to `/api/auth/login`

### Common Issues:
- **Login fails**: Check password hash generation
- **Redirect loops**: Verify user role in database
- **Page not loading**: Check ProtectedRoute implementation

## 🔧 Configuration

### Environment Variables:
- Uses existing Supabase configuration
- No additional environment variables needed

### Database Setup:
- Ensure `teams` table exists
- Add test team accounts
- Verify password hashes

---

**The submission portal is now secure and only accessible to authenticated teams!** 🔐