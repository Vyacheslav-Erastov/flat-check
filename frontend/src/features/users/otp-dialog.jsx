import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material"
import { MuiOtpInput } from "mui-one-time-password-input"
import { useState } from "react";

export const OtpDialog = ({ email, open, handleClose, handleOtp }) => {

    const [otp, setOtp] = useState("")
    const length = 6;

    const handleChange = (newValue) => {
        setOtp(newValue)
    }


    return <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Код проверки</DialogTitle>
        <DialogContent>
            <DialogContentText>
                {`Введите код проверки, отправленный на ${email}`}
            </DialogContentText>
            <MuiOtpInput value={otp} onChange={handleChange} length={length} />
        </DialogContent>
        <DialogActions>
            <Button onClick={handleClose}>Отмена</Button>
            <Button onClick={() => handleOtp(email, otp)}>
                Подтвердить
            </Button>
        </DialogActions>
    </Dialog>
}