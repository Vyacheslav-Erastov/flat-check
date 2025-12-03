import { Button, Link, Typography } from "@mui/material";
import CardActions from "@mui/material/CardActions";
import { CredentialsContainer, CredentialsForm } from "@features/users";
import { useAuth } from "@features/layout";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { signinUser } from "@api/users";
import { OtpDialog } from "@features/users/otp-dialog";
import { useState } from "react";

export const SignIn = () => {
  const auth = useAuth();

  const handleSubmit = (values) => {
    signinUser(values).then((response) => {
      if (response.status >= 400 || !response.status) return;
      if (response.data?.status !== "ok") return
      setOtpOpen({ open: true, email: values.email })
    });
  };

  const [otpOpen, setOtpOpen] = useState({ open: false, email: null })

  const handleOtp = (email, otp) => {
    auth.verifyOtpAction({ email: email, otp: otp })
  }


  return (
    <CredentialsContainer>
      <OtpDialog open={otpOpen.open} email={otpOpen.email} handleClose={() => setOtpOpen({ open: false, email: null })} handleOtp={handleOtp} />
      <CredentialsForm onSubmit={handleSubmit} title={"Вход"}>
        <Typography
          fontSize={"14px"}
          sx={{ display: "flex", justifyContent: "center", my: "20px" }}
        >
          Ещё не зарегистрированы?
          <Link href="/signup" color="text.primary" sx={{ ml: 1 }}>
            Регистрация
          </Link>
        </Typography>
        <CardActions>
          <Button
            variant="contained"
            type="submit"
            startIcon={<ExitToAppIcon />}
            fullWidth
          >
            Войти
          </Button>
        </CardActions>
      </CredentialsForm>
    </CredentialsContainer>
  );
};
