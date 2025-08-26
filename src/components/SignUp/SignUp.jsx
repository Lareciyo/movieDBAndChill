import React, { useState } from "react";
import { isAlpha, isAlphanumeric, isEmail } from 'validator'

import {
  Box,
  Button,
  Container,
  Grid,
  TextField,
  Typography,
  Paper,
  useScrollTrigger,
} from "@mui/material";


export default function SignUp() {
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [firstNameError, setFirstNameError] = useState(false)
    const [lastNameError, setLastNameError] = useState(false)
    const [usernameError, setUsernameError] = useState(false)
    const [emailError, setEmailError] = useState(false)
    const [passwordError, setPasswordError] = useState(false)
    
   

const handleSubmit = async (e)=>{
    e.preventDefault()
    try {
        //validate first name
        if(isAlpha(firstName)){
            setFirstNameError(false)
        }else{
            setFirstNameError(true)
        }

        //the last name
         if(isAlpha(lastName)){
            setLastNameError(false)
        }else{
            setLastNameError(true)
        }
        //validate username
        if(isAlphanumeric(username)){
          setUsernameError(false);
        }else{
          setUsernameError(true)
        }

        //the email
          if(isEmail(email)){
            setEmailError(false)
        }else{
            setEmailError(true)
        }

        //password matchable
          if(password === confirmPassword){
            setPasswordError(false)
        }else{
            setPasswordError(true)
        }
        
        //call to backend if there is an error
    } catch (error) {
        console.log(error)
    }

}


  return (
    <Container component="main" maxWidth="sm" sx={{display: 'flex', marginTop: '250px', position: "relative"}}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography component="h1" variant="h5" align="center" gutterBottom>
          Create Account
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                error={firstNameError}
                helperText={firstNameError ? "First name must be Alphabetical" : ''}
                id="firstName"
                label="First Name"
                name="firstName"
                autoComplete="given-name"
                onChange={(e) => setFirstName(e.target.value)}
                value={firstName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                 error={lastNameError}
                helperText={lastNameError ? "Last name must be Alphabetical" : ''}
                id="lastName"
                label="Last Name"
                name="lastName"
                autoComplete="family-name"
                onChange={(e) => setLastName(e.target.value)}
                value={lastName}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                error={emailError}
                helperText={emailError ? "Email must be valid" : ''}
                id="email"
                label="Email Address"
                name="email"
                autoComplete="email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                 error={usernameError}
                helperText={usernameError ? "Username must be Alphanumerical" : ''}
                id="username"
                label="Username"
                name="username"
                // autoComplete="username"
                onChange={(e) => setUsername(e.target.value)}
                value={username}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                id="password"
                // autoComplete="new-password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                error={passwordError}
                helperText={passwordError ? "Password must match" : ''}
                name="confirmPassword"
                label="Confirm Password"
                type="password"
                id="confirmPassword"
                // autoComplete="new-password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                value={confirmPassword}
              />
            </Grid>
          </Grid>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Sign Up
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
