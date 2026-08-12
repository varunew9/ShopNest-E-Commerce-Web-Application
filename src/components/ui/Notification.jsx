import { useEffect } from "react";
import useNotificationStore from "../../store/notificationStore";

function Notification() {
  const notification = useNotificationStore((state) => state.notification);

  const clearNotification = useNotificationStore(
    (state) => state.clearNotification
  );

  useEffect(() => {
    if (!notification) {
      return;
    }

    const timer = setTimeout(() => {
      clearNotification();
    }, 1500);

    return () => {
      clearTimeout(timer);
    };
  }, [notification, clearNotification]);

  if (!notification) {
    return null;
  }

  const isSuccess = notification.type === "success";

  return (
    <div
      className="fixed right-4 top-20 z-50 w-[calc(100%-2rem)] max-w-sm"
      role="status"
      aria-live="polite"
    >
      <div
        className={`flex items-start gap-3 rounded-xl border p-4 shadow-lg ${
          isSuccess
            ? "border-green-200 bg-white dark:border-green-900 dark:bg-neutral-900"
            : "border-red-200 bg-white dark:border-red-900 dark:bg-neutral-900"
        }`}
      >
        {/* Icon */}
        <div
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
            isSuccess
              ? "bg-green-100 text-green-600 dark:bg-green-950/50 dark:text-green-400"
              : "bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400"
          }`}
        >
          {isSuccess ? "✓" : "!"}
        </div>

        {/* Message */}
        <p
          className={`flex-1 pt-0.5 text-sm font-medium ${
            isSuccess
              ? "text-green-800 dark:text-green-300"
              : "text-red-800 dark:text-red-300"
          }`}
        >
          {notification.message}
        </p>

        {/* Close */}
        <button
          type="button"
          onClick={clearNotification}
          aria-label="Close notification"
          className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-neutral-800 dark:hover:text-slate-200"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default Notification;
