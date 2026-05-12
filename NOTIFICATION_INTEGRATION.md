# Notification System Integration Guide

## Overview
This notification system provides real-time alerts for expiring items and other app events. It includes storage persistence, badge counters, and dismissible notifications.

## Files Created
- `notification-system.js` - Core notification logic
- `notification-styles.css` - UI styles for notifications
- This integration guide

## How to Integrate

### 1. Add Script References to `index.html`

Add these lines before the closing `</body>` tag:

```html
<!-- Load notification system before app.js -->
<script src="notification-system.js"></script>
<!-- Your existing app.js -->
<script src="app.js"></script>
```

### 2. Add HTML Elements to `index.html`

Add the notification container to the topbar section (after the account area):

```html
<header class="topbar">
  <div>
    <p class="eyebrow">Shared kitchen</p>
    <h2 id="viewTitle">Dashboard</h2>
  </div>
  <div class="account-area">
    <button class="notification-bell-button" type="button" id="notificationBell" aria-label="Notifications">
      🔔
      <span class="badge" id="notificationBadge" class="is-hidden">0</span>
    </button>
    <span id="activeUserName">Alex</span>
    <button class="ghost-button compact" type="button" id="logoutButton">Log out</button>
  </div>
</header>

<!-- Notification container -->
<div id="notificationContainer" aria-label="Notifications" aria-live="polite" aria-atomic="false"></div>
```

### 3. Link the CSS

Add to the `<head>` section of `index.html`:

```html
<link rel="stylesheet" href="notification-styles.css" />
```

### 4. Modify `app.js` to Use Notifications

#### Update the `renderAlerts()` function:

Replace the existing `renderAlerts()` function with:

```javascript
function renderAlerts() {
  const container = document.querySelector("#alertList");
  const rows = expiringItems().slice(0, 4);
  
  // Check for expiring items and create notifications
  if (state.data) {
    NotificationSystem.checkExpiryItems(state.data.items, 1, 3);
  }
  
  container.innerHTML = rows.length ? rows.map((item) => `
    <article class="alert-row">
      <span class="alert-badge">${item.days}</span>
      <div>
        <strong>${item.name} needs a plan</strong>
        <p>${item.days <= 1 ? "Use today, freeze, or share it." : "Plan it into a recipe before it is forgotten."}</p>
      </div>
    </article>
  `).join("") : `<p class="empty-state">No urgent expiry alerts.</p>`;
}
```

#### Update the `login()` function:

```javascript
function login(user) {
  state.currentUser = user;
  state.data = loadUserData(user.email);
  localStorage.setItem(SESSION_KEY, user.email);
  authScreen.classList.add("is-hidden");
  appShell.classList.remove("is-hidden");
  document.querySelector("#activeUserName").textContent = user.name;
  
  // Initialize notifications
  NotificationSystem.renderNotifications();
  NotificationSystem.updateBadge();
  
  renderAll();
}
```

#### Update the `renderAll()` function:

Add at the end:

```javascript
function renderAll() {
  if (!state.data) return;
  renderMetrics();
  renderUseFirst();
  renderAlerts();  // This now triggers notification checks
  renderMeals();
  renderInventory();
  renderRecipes();
  renderShoppingList();
  renderPhonePreview();
  renderSettings();
  
  // Update notification badge
  NotificationSystem.updateBadge();
}
```

#### Update the `handleInventoryAction()` function:

Replace success notifications with:

```javascript
function handleInventoryAction(action, id) {
  const item = state.data.items.find((entry) => entry.id === id);
  if (!item) return;
  if (action === "use") {
    state.data.items = state.data.items.filter((entry) => entry.id !== id);
    state.data.savedKg += item.days <= 5 ? 0.4 : 0.2;
    state.data.rescuedItems += 1;
    NotificationSystem.notifySuccess(`${item.name} marked as used. Impact updated.`);
  }
  if (action === "freeze") {
    item.place = "Freezer";
    item.days += 21;
    NotificationSystem.notifySuccess(`${item.name} moved to freezer and expiry extended.`);
  }
  saveUserData();
  renderAll();
}
```

#### Update other notification calls:

Replace `showToast()` calls with `NotificationSystem.notifySuccess()` or other notification methods:

```javascript
// In addGrocery():
NotificationSystem.notifySuccess(`${name} added to inventory.`);

// In scanReceipt():
NotificationSystem.notifySuccess("Receipt scanned. New groceries were added.");

// In generateMealPlan():
NotificationSystem.notifySuccess("Meal plan generated from your preferences and expiring ingredients.");

// In addShoppingItem():
NotificationSystem.notifySuccess(exists ? `${item} is already in your inventory.` : `${item} added to shopping list.`);

// In buildShoppingListFromMealPlan():
NotificationSystem.notifySuccess("Shopping list rebuilt from meal plan and inventory.");
```

### 5. Add Event Listeners

Add this before the existing event listeners in `app.js`:

```javascript
// Notification bell button
document.querySelector("#notificationBell").addEventListener("click", () => {
  const unread = NotificationSystem.getUnreadNotifications();
  if (unread.length > 0) {
    NotificationSystem.markAllAsRead();
    NotificationSystem.updateBadge();
  }
});
```

## Usage Examples

### Check for expiring items (called during renders):
```javascript
NotificationSystem.checkExpiryItems(state.data.items, 1, 3);
// Creates notifications for items expiring in 1 day (critical) or 3 days (warning)
```

### Create custom notifications:
```javascript
NotificationSystem.notifySuccess("Operation successful!");
NotificationSystem.notifyWarning("This might cause issues");
NotificationSystem.notifyError("Something went wrong");
NotificationSystem.notifyInfo("Here's some information");
```

### Manage notifications:
```javascript
const unread = NotificationSystem.getUnreadNotifications();
NotificationSystem.markAllAsRead();
NotificationSystem.clearAll();
```

## Notification Types

- **expiry** (Critical/Warning) - Items expiring soon
- **success** - Successful operations
- **warning** - Warning messages
- **error** - Error messages
- **info** - Information messages

## Customization

### Adjust expiry thresholds:
In `renderAlerts()`, modify the thresholds:
```javascript
NotificationSystem.checkExpiryItems(state.data.items, 1, 3);
// First number: critical (expires in X days)
// Second number: warning (expires in X days)
```

### Modify auto-dismiss timeout:
Edit `notification-system.js` line 8:
```javascript
const NOTIFICATION_TIMEOUT = 5000; // Change to desired milliseconds
```

### Adjust max stored notifications:
Edit `notification-system.js` line 38:
```javascript
if (notifications.length > 50) { // Change to desired limit
```

## Features

✅ Persistent storage with localStorage
✅ Real-time expiry alerts
✅ Badge counter for unread notifications
✅ Auto-dismiss for non-critical alerts
✅ Manual dismiss with × button
✅ Smooth animations
✅ Mobile responsive
✅ Accessibility support (ARIA labels)
✅ Type-based styling (critical, warning, success, etc.)
