"use client";

import { useDispatch, useSelector } from "react-redux";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { hideNotification } from "@/lib/store/notificationSlice";

export default function Notification() {
  const dispatch = useDispatch();
  const { message, type, open } = useSelector(
    (state) => state.notification
  );

  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={() => dispatch(hideNotification())}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
    >
      <Alert
        onClose={() => dispatch(hideNotification())}
        severity={type}
        icon={false}
        sx={{
          zIndex: 1500,
          backgroundColor: "#f8f7f4",
          color: "#67645f",
          border: "1px solid #e8e4dc",
          borderRadius: "12px",
          boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
          fontSize: "13px",
          fontWeight: 400,
          letterSpacing: "0.01em",
          minWidth: "280px",
          "& .MuiAlert-action": {
            color: "#67645f",
            paddingTop: 0,
          },
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
}