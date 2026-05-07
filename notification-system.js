/* ============================================
   Notification System - Core Engine
   ============================================ */

const NotificationSystem = (() => {
  const NOTIFICATION_TIMEOUT = 5000; // 5 seconds
  const MAX_NOTIFICATIONS = 50;
  const STORAGE_KEY = "fresh-ai-notifications";

  // Initialize storage
  const initStorage = () => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    }
  };

  // Escape HTML to prevent XSS
  const escapeHtml = (text) => {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  };

  // Get all notifications from storage
  const getNotifications = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch (error) {
      console.error("Error reading notifications:", error);
      return [];
    }
  };

  // Save notifications to storage
  const saveNotifications = (notifications) => {
    try {
      // Keep only the last MAX_NOTIFICATIONS
      const toStore = notifications.slice(-MAX_NOTIFICATIONS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch (error) {
      console.error("Error saving notifications:", error);
    }
  };

  // Create a new notification object
  const createNotification = (message, type = "info", icon = "ℹ️", severity = "normal") => {
    return {
      id: `notif-${Date.now()}-${Math.random()}`,
      message: String(message),
      type,
      icon,
      severity, // "normal", "warning", "critical"
      timestamp: new Date().toISOString(),
      isRead: false
    };
  };

  // Add notification to storage
  const addNotification = (notification) => {
    const notifications = getNotifications();
    notifications.push(notification);
    saveNotifications(notifications);
    updateBadge();
    return notification;
  };

  // Get unread notifications
  const getUnreadNotifications = () => {
    return getNotifications().filter((n) => !n.isRead);
  };

  // Mark notification as read
  const markAsRead = (notificationId) => {
    const notifications = getNotifications();
    const notification = notifications.find((n) => n.id === notificationId);
    if (notification) {
      notification.isRead = true;
      saveNotifications(notifications);
      updateBadge();
    }
  };

  // Mark all as read
  const markAllAsRead = () => {
    const notifications = getNotifications();
    notifications.forEach((n) => (n.isRead = true));
    saveNotifications(notifications);
    updateBadge();
  };

  // Clear all notifications
  const clearAll = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    updateBadge();
    renderNotifications();
  };

  // Update badge count
  const updateBadge = () => {
    const badge = document.querySelector("#notificationBadge");
    if (!badge) return;

    const unread = getUnreadNotifications();
    const count = unread.length;

    if (count > 0) {
      badge.textContent = count > 99 ? "99+" : count;
      badge.classList.remove("is-hidden");
    } else {
      badge.classList.add("is-hidden");
    }
  };

  // Render notifications to DOM
  const renderNotifications = () => {
    const container = document.querySelector("#notificationContainer");
    if (!container) return;

    const notifications = getNotifications();
    const recentNotifications = notifications.slice(-5).reverse(); // Show last 5

    container.innerHTML = recentNotifications
      .map((notif) => {
        const readClass = notif.isRead ? "is-read" : "";
        const severityClass = notif.severity === "critical" ? "notification-critical" : "";
        const typeClass = `notification-${notif.type}`;
        const classes = `notification ${typeClass} ${severityClass} ${readClass}`;

        return `
          <div class="${classes}" data-notification-id="${notif.id}" role="status" aria-live="polite">
            <div class="notification-content">
              <span class="notification-icon" aria-hidden="true">${notif.icon}</span>
              <span class="notification-message">${escapeHtml(notif.message)}</span>
            </div>
            <button 
              type="button" 
              class="notification-close" 
              aria-label="Close notification"
              data-close-id="${notif.id}"
            >
              ×
            </button>
          </div>
        `;
      })
      .join("");

    // Add event listeners for close buttons
    container.querySelectorAll(".notification-close").forEach((button) => {
      button.addEventListener("click", (event) => {
        const notificationId = event.currentTarget.dataset.closeId;
        markAsRead(notificationId);
        event.currentTarget.closest(".notification").style.animation = "slideOutRight 0.3s ease-out";
        setTimeout(() => renderNotifications(), 300);
      });
    });
  };

  // Check for expiring items and create notifications
  const checkExpiryItems = (items, criticalThreshold = 1, warningThreshold = 3) => {
    if (!Array.isArray(items)) return;

    items.forEach((item) => {
      const daysLeft = item.days || 0;

      // Critical: expires today or tomorrow
      if (daysLeft <= criticalThreshold) {
        const notification = createNotification(
          `🚨 ${escapeHtml(item.name)} expires TODAY!`,
          "expiry",
          "🚨",
          "critical"
        );
        // Check if we already have a recent notification for this item
        const existing = getNotifications().find(
          (n) => n.message.includes(item.name) && n.severity === "critical" && n.type === "expiry"
        );
        if (!existing) {
          addNotification(notification);
          renderNotifications();
        }
      }
      // Warning: expires in 2-3 days
      else if (daysLeft <= warningThreshold) {
        const notification = createNotification(
          `⚠️ ${escapeHtml(item.name)} expires in ${daysLeft} day${daysLeft === 1 ? "" : "s"}`,
          "expiry",
          "⚠️",
          "warning"
        );
        // Check if we already have a recent notification for this item
        const existing = getNotifications().find(
          (n) => n.message.includes(item.name) && n.severity === "warning" && n.type === "expiry"
        );
        if (!existing) {
          addNotification(notification);
          // Auto-dismiss warning notifications
          setTimeout(() => {
            markAsRead(notification.id);
            renderNotifications();
          }, NOTIFICATION_TIMEOUT);
        }
      }
    });
  };

  // Public methods for creating specific notification types
  const notifySuccess = (message) => {
    const notification = createNotification(message, "success", "✓", "normal");
    addNotification(notification);
    renderNotifications();
    // Auto-dismiss success notifications
    setTimeout(() => {
      markAsRead(notification.id);
      renderNotifications();
    }, NOTIFICATION_TIMEOUT);
  };

  const notifyWarning = (message) => {
    const notification = createNotification(message, "warning", "⚠️", "warning");
    addNotification(notification);
    renderNotifications();
    // Auto-dismiss warning notifications
    setTimeout(() => {
      markAsRead(notification.id);
      renderNotifications();
    }, NOTIFICATION_TIMEOUT);
  };

  const notifyError = (message) => {
    const notification = createNotification(message, "error", "✕", "normal");
    addNotification(notification);
    renderNotifications();
    // Auto-dismiss error notifications after longer time
    setTimeout(() => {
      markAsRead(notification.id);
      renderNotifications();
    }, NOTIFICATION_TIMEOUT + 2000);
  };

  const notifyInfo = (message) => {
    const notification = createNotification(message, "info", "ℹ️", "normal");
    addNotification(notification);
    renderNotifications();
    // Auto-dismiss info notifications
    setTimeout(() => {
      markAsRead(notification.id);
      renderNotifications();
    }, NOTIFICATION_TIMEOUT);
  };

  // Initialize on load
  const init = () => {
    initStorage();
    renderNotifications();
    updateBadge();
  };

  // Public API
  return {
    init,
    checkExpiryItems,
    notifySuccess,
    notifyWarning,
    notifyError,
    notifyInfo,
    getNotifications,
    getUnreadNotifications,
    markAsRead,
    markAllAsRead,
    clearAll,
    updateBadge,
    renderNotifications
  };
})();

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => NotificationSystem.init());
} else {
  NotificationSystem.init();
}
