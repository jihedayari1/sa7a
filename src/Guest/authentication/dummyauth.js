// authentication/dummyauth.js
import { generateTFASecret, generateQRCode, verifyTFACode } from './tfa';

// Re-export the TFA functions so they're available from dummyauth
export { generateTFASecret, generateQRCode, verifyTFACode };

export function getUsers() {
  const data = localStorage.getItem("users");
  return data ? JSON.parse(data) : [];
}

export function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// In dummyauth.js - UPDATE registerUser function:
export function registerUser(newUser) {
  const users = getUsers();

  const exists = users.some(
    (u) => u.username === newUser.username || u.emailadress === newUser.emailadress
  );

  if (exists) {
    return { error: "User already exists" };
  }

  // Generate TFA secret for new user (disabled by default)
  const tfaSecret = generateTFASecret();
  const userWithTFA = {
    ...newUser,
    tfaSecret,
    tfaEnabled: false // TFA disabled by default
  };

  users.push(userWithTFA);
  saveUsers(users);

  return { success: true, tfaSecret };
}
// In dummyauth.js - UPDATE loginUser function:
export function loginUser({ username, password }) {
  const users = getUsers();

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) return { error: "Invalid username or password" };

  // Check if TFA is enabled - look in the users array, not just loggedUser
  if (user.tfaEnabled) {
    return { 
      success: true, 
      user: { 
        username: user.username, 
        role: user.role,
        tfaEnabled: true,
        tfaSecret: user.tfaSecret // Include the secret for verification
      },
      requiresTFA: true,
      tfaEnabled: true
    };
  }

  // Store the full user data including TFA status
  localStorage.setItem("loggedUser", JSON.stringify(user));

  return { 
    success: true, 
    user,
    requiresTFA: false 
  };
}

// Verify TFA code and complete login
export async function verifyTFA(username, code) {
  const users = getUsers();
  const user = users.find(u => u.username === username);
  
  if (!user) {
    return { error: "User not found" };
  }

  // Await async TOTP verification
  const ok = await verifyTFACode(user.tfaSecret, code);
  if (!ok) {
    return { error: "Invalid TFA code" };
  }

  localStorage.setItem("loggedUser", JSON.stringify(user));
  return { success: true, user };
}

// Enable TFA for a user
// In dummyauth.js - UPDATE THE enableTFA function:
// In dummyauth.js - UPDATE THE enableTFA function:
// In dummyauth.js - UPDATE enableTFA function:
// In dummyauth.js - FIXED enableTFA function:
export function enableTFA(username) {
  console.log("🔄 Enabling TFA for:", username);
  
  const users = getUsers();
  const userIndex = users.findIndex(u => u.username === username);
  
  if (userIndex === -1) {
    console.log("❌ User not found in users array");
    return { error: "User not found" };
  }

  console.log("📝 Before enable - User:", users[userIndex]);
  
  // Enable TFA
  users[userIndex].tfaEnabled = true;
  saveUsers(users);
  
  console.log("📝 After enable - User:", users[userIndex]);
  
  // CRITICAL: Update the loggedUser in localStorage to match
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
  if (loggedUser.username === username) {
    const updatedLoggedUser = {
      ...loggedUser,
      tfaEnabled: true,
      tfaSecret: users[userIndex].tfaSecret // Ensure secret is included
    };
    localStorage.setItem("loggedUser", JSON.stringify(updatedLoggedUser));
    console.log("✅ Updated loggedUser:", updatedLoggedUser);
  }
  
  // Verify the update worked
  const updatedUsers = getUsers();
  const updatedUser = updatedUsers.find(u => u.username === username);
  console.log("✅ Final verification - User TFA status:", updatedUser?.tfaEnabled);
  
  return { success: true };
}
// Disable TFA for a user
// In dummyauth.js - UPDATE disableTFA function:
// In dummyauth.js - FIXED disableTFA function:
export function disableTFA(username) {
  console.log("🔄 Disabling TFA for user:", username);
  
  const users = getUsers();
  const userIndex = users.findIndex(u => u.username === username);
  
  if (userIndex === -1) {
    console.log("❌ User not found in users array");
    return { error: "User not found" };
  }

  console.log("📝 Before disable - User:", users[userIndex]);
  
  // Disable TFA but keep the secret
  users[userIndex].tfaEnabled = false;
  saveUsers(users);
  
  console.log("📝 After disable - User:", users[userIndex]);
  
  // CRITICAL: Update the loggedUser in localStorage to match
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
  if (loggedUser.username === username) {
    const updatedLoggedUser = {
      ...loggedUser,
      tfaEnabled: false
      // Keep tfaSecret for re-enablement
    };
    localStorage.setItem("loggedUser", JSON.stringify(updatedLoggedUser));
    console.log("✅ Updated loggedUser:", updatedLoggedUser);
  }
  
  return { success: true };
}

// Get TFA secret for a user (for setup)
export function getTFASecret(username) {
  const users = getUsers();
  const user = users.find(u => u.username === username);
  return user ? user.tfaSecret : null;
}
// In dummyauth.js - ADD syncTFASStatus function:
export function syncTFAStatus(username) {
  const users = getUsers();
  const systemUser = users.find(u => u.username === username);
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
  
  if (systemUser && loggedUser.username === username) {
    // Sync TFA status from system to logged user
    if (loggedUser.tfaEnabled !== systemUser.tfaEnabled) {
      const updatedLoggedUser = {
        ...loggedUser,
        tfaEnabled: systemUser.tfaEnabled,
        tfaSecret: systemUser.tfaSecret
      };
      localStorage.setItem("loggedUser", JSON.stringify(updatedLoggedUser));
      console.log("🔄 Synced TFA status for logged user");
    }
  }
  
  return systemUser ? systemUser.tfaEnabled : false;
}