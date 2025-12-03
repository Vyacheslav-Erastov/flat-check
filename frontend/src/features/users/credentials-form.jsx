import { Card, CardContent, Stack, TextField, Typography } from "@mui/material";

import * as Yup from "yup";

import { useFormik } from "formik";

const CredentialsSchema = Yup.object().shape({
  email: Yup.string().required('Введите адрес электронной почты').email('Некорректный адрес электронной почты'),
  password: Yup.string()
    .required("Введите пароль")
    .min(4, "Пароль должен содержать не менее 4 символов"),
});

export const CredentialsForm = ({ onSubmit, title, children }) => {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: CredentialsSchema,
    onSubmit: (values) => {
      onSubmit(values);
    },
  });
  return (
    <Card
      sx={{
        borderRadius: 3,
        width: 500,
        p: 1,
        backgroundColor: "background.default",
      }}
    >
      <Typography
        variant="h5"
        component="div"
        sx={{ mt: 2, textAlign: "center" }}
      >
        {title}
      </Typography>
      <form onSubmit={formik.handleSubmit}>
        <CardContent>
          <Stack spacing={2}>
            <TextField
              fullWidth
              name="email"
              id="email"
              label="Электронная почта"
              variant="outlined"
              // type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
            <TextField
              fullWidth
              type="password"
              name="password"
              id="password"
              label="Пароль"
              variant="outlined"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
            />
          </Stack>
        </CardContent>
        {children}
      </form>
    </Card>
  );
};
