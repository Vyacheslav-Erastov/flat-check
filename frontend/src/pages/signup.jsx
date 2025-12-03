import { Button, Link, Typography } from "@mui/material";
import CardActions from "@mui/material/CardActions";
import { useNavigate } from "react-router-dom";
import { CredentialsContainer, CredentialsForm } from "@features/users";
import { signupUser } from "@api/users";

export const SignUp = () => {
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    signupUser(values).then((response) => {
      if (response.status >= 400 || !response.status) return;
      navigate("/signin");
    });
  };

  return (
    <CredentialsContainer>
      <CredentialsForm onSubmit={handleSubmit} title={"Регистрация"}>
        <Typography
          fontSize={"14px"}
          sx={{ display: "flex", justifyContent: "center", my: "20px" }}
        >
          Уже зарегистрированы?
          <Link href="/signin" color="text.primary" sx={{ ml: 1 }}>
            Вход
          </Link>
        </Typography>
        <CardActions>
          <Button variant="contained" type="submit" fullWidth>
            Зарегистрироваться
          </Button>
        </CardActions>
      </CredentialsForm>
    </CredentialsContainer>
  );
};
