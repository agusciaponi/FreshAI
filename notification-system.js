/* ============================================
   Notification System - Core Engine
   ============================================ */

const NotificationSystem = (() => {
  const NOTIFICATION_TIMEOUT = 5000; // 5 seconds
  const MAX_NOTIFICATIONS = 50;
  const MAX_VISIBLE_NOTIFICATIONS = 3;
  const STORAGE_KEY = "fresh-ai-notifications";

  // In-memory sets to track which items have already triggered expiry
  // notifications this session. Prevents re-creation after the user
  // dismisses a notification, since renderAlerts() runs on every renderAll().
  const notifiedCritical = new Set();
  const notifiedWarning = new Set();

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

  const translate = (key, params = {}) => {
    const api = window.FreshAIi18n;
    if (api?.t) return api.t(key, params);
    const fallback = {
      "notification.close": "Close notification",
      "notification.clearAll": "Clear all",
      "notification.itemFallback": "Item"
    };
    return fallback[key] || key;
  };

  const translatePlural = (key, count, params = {}) => {
    const api = window.FreshAIi18n;
    if (api?.tp) return api.tp(key, count, params);
    return translate(key, { ...params, count });
  };

  const displayItemName = (item) => {
    const api = window.FreshAIi18n;
    if (api?.itemName) return api.itemName(item);
    return String(item?.name || translate("notification.itemFallback")).trim() || translate("notification.itemFallback");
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
      // Store plain text — escapeHtml is only for rendering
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

  // Render notifications to DOM — only shows UNREAD notifications
  const renderNotifications = () => {
    const container = document.querySelector("#notificationContainer");
    if (!container) return;

    // FIX: Only show unread notifications. Previously all notifications
    // (including dismissed ones) were re-rendered because there was no
    // isRead filter here — closing one just added the class but kept
    // the item in the next render cycle.
    const unread = getUnreadNotifications().slice(-MAX_VISIBLE_NOTIFICATIONS).reverse();

    if (unread.length === 0) {
      container.innerHTML = "";
      return;
    }

    const notificationsMarkup = unread
      .map((notif) => {
        const severityClass = notif.severity === "critical" ? "notification-critical" : "";
        const typeClass = `notification-${notif.type}`;
        const classes = `notification ${typeClass} ${severityClass}`.trim();

        return `
          <div class="${classes}" data-notification-id="${escapeHtml(notif.id)}" role="status" aria-live="polite">
            <div class="notification-content">
              <span class="notification-icon" aria-hidden="true">${notif.icon}</span>
              <span class="notification-message">${escapeHtml(notif.message)}</span>
            </div>
            <button
              type="button"
              class="notification-close"
              aria-label="${escapeHtml(translate("notification.close"))}"
              data-close-id="${escapeHtml(notif.id)}"
            >×</button>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="notification-toolbar">
        <button type="button" class="notification-clear-all" data-clear-notifications>${escapeHtml(translate("notification.clearAll"))}</button>
      </div>
      ${notificationsMarkup}
    `;

    const clearButton = container.querySelector("[data-clear-notifications]");
    clearButton?.addEventListener("click", () => {
      container.querySelectorAll(".notification").forEach((el) => {
        el.style.animation = "slideOutRight 0.22s ease-out forwards";
      });
      setTimeout(() => clearAll(), 240);
    });

    // Add close button listeners
    container.querySelectorAll(".notification-close").forEach((button) => {
      button.addEventListener("click", (event) => {
        const notificationId = event.currentTarget.dataset.closeId;
        // Hide immediately so there's no flicker between markAsRead and re-render
        const el = event.currentTarget.closest(".notification");
        if (el) {
          el.style.animation = "slideOutRight 0.25s ease-out forwards";
        }
        markAsRead(notificationId);
        // Re-render after animation completes
        setTimeout(() => renderNotifications(), 280);
      });
    });
  };

  // Check for expiring items and create notifications.
  // Uses in-memory Sets (notifiedCritical / notifiedWarning) so that once
  // a notification is created for an item this session it is never recreated,
  // even if the user dismisses it and renderAll() fires again.
  const checkExpiryItems = (items, criticalThreshold = 1, warningThreshold = 3) => {
    if (!Array.isArray(items)) return;

    items.forEach((item) => {
      const daysLeft = Number(item.days);
      if (!Number.isFinite(daysLeft)) return;
      const name = displayItemName(item);
      const key = item.id || `${name}:${item.place || ""}`;

      // New: expired items (days < 0) => black alert
      if (daysLeft < 0) {
        const expiredKey = `expired:${key}`;
        if (!notifiedCritical.has(expiredKey)) {
          notifiedCritical.add(expiredKey);
          const notification = createNotification(
            translate("alert.expiredTitle", { name }),
            "expired",
            "☠️",
            "normal"
          );
          addNotification(notification);
          renderNotifications();
        }
      } else if (daysLeft <= criticalThreshold) {
        if (!notifiedCritical.has(key)) {
          notifiedCritical.add(key);
          const notification = createNotification(
            window.FreshAIi18n?.language?.() === "es" ? `${name} caduca HOY` : `${name} expires TODAY!`,
            "expiry",
            "🚨",
            "critical"
          );
          addNotification(notification);
          renderNotifications();
        }
      } else if (daysLeft <= warningThreshold) {
        if (!notifiedWarning.has(key)) {
          notifiedWarning.add(key);
          const notification = createNotification(
            window.FreshAIi18n?.language?.() === "es"
              ? `${name} caduca en ${daysLeft} día${daysLeft === 1 ? "" : "s"}`
              : `${name} expires in ${daysLeft} day${daysLeft === 1 ? "" : "s"}`,
            "expiry",
            "⚠️",
            "warning"
          );
          addNotification(notification);
          setTimeout(() => {
            markAsRead(notification.id);
            renderNotifications();
          }, NOTIFICATION_TIMEOUT);
          renderNotifications();
        }
      }

    });
  };

  const notifySuccess = (message) => {
    const notification = createNotification(message, "success", "✓", "normal");
    addNotification(notification);
    renderNotifications();
    setTimeout(() => {
      markAsRead(notification.id);
      renderNotifications();
    }, NOTIFICATION_TIMEOUT);
  };

  const notifyWarning = (message) => {
    const notification = createNotification(message, "warning", "⚠️", "warning");
    addNotification(notification);
    renderNotifications();
    setTimeout(() => {
      markAsRead(notification.id);
      renderNotifications();
    }, NOTIFICATION_TIMEOUT);
  };

  const notifyError = (message) => {
    const notification = createNotification(message, "error", "✕", "normal");
    addNotification(notification);
    renderNotifications();
    setTimeout(() => {
      markAsRead(notification.id);
      renderNotifications();
    }, NOTIFICATION_TIMEOUT + 2000);
  };

  const notifyInfo = (message) => {
    const notification = createNotification(message, "info", "ℹ️", "normal");
    addNotification(notification);
    renderNotifications();
    setTimeout(() => {
      markAsRead(notification.id);
      renderNotifications();
    }, NOTIFICATION_TIMEOUT);
  };

  const init = () => {
    initStorage();
    renderNotifications();
    updateBadge();
  };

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
