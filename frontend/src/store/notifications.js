import { atom } from "nanostores";

export const $notifications = atom([]);

export const setNotifications = (notifications) => {
  $notifications.set(notifications);
};
