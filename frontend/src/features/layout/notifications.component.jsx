import { useStore } from "@nanostores/react";
import { Toast } from "@features/ui";
import { $notifications, setNotifications } from "@store/notifications";
import { Stack } from "@mui/material";

export const NotificationsC = () => {
  const notifications = useStore($notifications);

  const handleClose = (index) => {
    setNotifications(notifications.filter((notification, i) => index !== i));
  };

  return (
    <>
      <Stack sx={{ position: "absolute", top: 24, right: 24 }} spacing={2}>
        {notifications.map((notification, index) => (
          <Toast
            key={index}
            message={notification.message}
            severity={notification.severity}
            handleClose={() => handleClose(index)}
            sx={{ zIndex: 100000 }}
          />
        ))}
      </Stack>
    </>
  );
};
