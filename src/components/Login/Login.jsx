import React, {useState} from "react";

import {Box, Button, Container, Grid, TextField, Typography, Paper} from "@mui/material";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [usernameError, setUsernameError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        //validating the username
        if (username.trim() === "") {
            //.trim() looks for the field to be empty
            setUsernameError(true);
        } else {
            setUsernameError(false);
        }
        //validating the password nd if the field is empty this will catch it
        if (password.trim() === "") {
            setPasswordError(true);
        } else {
            setPasswordError(false);
        }
    };

    return (
        <Container
            component="main"
            maxWidth="sm"
            sx={{
                display: "flex",
                marginTop: "250px",
                position: "relative",
            }}
        >
            <Paper elevation={3} sx={{p: 4, borderRadius: 2}}>
                <Typography component="h1" variant="h5" align="center" gutterBottom>
                    Login
                </Typography>

                <Box component="form" onSubmit={handleSubmit} noValidate sx={{mt: 2}}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                required
                                fullWidth
                                error={usernameError}
                                helperText={usernameError ? "Username required" : ""}
                                id="username"
                                label="Username"
                                name="username"
                                onChange={(e) => setUsername(e.target.value)}
                                value={username}
                            />
                        </Grid>
                        {/* Rewrote the data for the username field, just like in the signup.jsx */}
                        <Grid item xs={12}>
                            <TextField
                                required
                                fullWidth
                                type="password"
                                error={passwordError}
                                helperText={passwordError ? "Password required" : ""}
                                id="password"
                                label="Password"
                                name="password"
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                            />
                        </Grid>
                    </Grid>
                    {/* copied the styling from the signup page */}
                    {/* Rewrote the data for the password field, just like in the signup.jsx */}
                    <Button type="submit" fullWidth variant="contained" sx={{mt: 3, mb: 2}}>
                        Login
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
