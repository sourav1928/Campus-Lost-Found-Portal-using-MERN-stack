import React, { useState } from "react";
import { Field, Formik, Form } from 'formik';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import { Link } from 'react-router-dom';
import axios from "axios";
import { toast } from 'react-toastify';
import {
  Typography,
  Button,
  Stack,
  Divider,
  TextField,
  Avatar,
} from '@mui/material';

function Signup() {
  const [info, setInfo] = useState("");
  const [image, setImage] = useState(null);
  const [imageURL, setImageURL] = useState("");
  const [progress, setProgress] = useState(0);

  // ==================== IMAGE UPLOAD ====================
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    const formData = new FormData();
    formData.append("image", file);

    try {
      // ⭐ FIXED: backend uses PORT 4000, NOT 5000
      const res = await axios.post("http://localhost:4000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (p) => {
          setProgress(Math.round((p.loaded * 100) / p.total));
        },
      });

      if (res.data.success) {
        setImageURL(res.data.url);

        toast.success("Image uploaded successfully!", {
          position: "bottom-right",
          autoClose: 800,
        });
      } else {
        toast.error("Image upload failed");
      }
    } catch (err) {
      console.error("❌ Upload error:", err);
      toast.error("Error uploading image");
    }
  };

  // ==================== SIGNUP SUBMIT ====================
  const handleSubmit = async (values) => {
    const { nickname, fullname, email, password } = values;

    try {
      const payload = {
        nickname,
        fullname,
        email,
        password,
        img: imageURL || "", // Cloudinary URL
      };

      const response = await axios.post(
        "http://localhost:4000/users/create",
        payload
      );

      setInfo(response.data);

      if (response.data === "Done") {
        toast.success("You are now successfully Signed up!", {
          position: "bottom-right",
          autoClose: 800,
        });

        window.location.href = "/log-in";
      } else {
        toast.error("Something is missing!", {
          position: "bottom-right",
          autoClose: 1000,
        });
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Signup failed. Try again later!");
    }
  };

  return (
    <Stack justifyContent="center" alignItems="center" width="100%" gap="20px" pt="10px">
      {/* TOP BANNER */}
      <Stack
        direction="row"
        width="100%"
        sx={{ backgroundColor: '#FAF3E0' }}
        height="125px"
        gap="4px"
        alignItems="center"
        justifyContent="center"
      >
        <Stack
          spacing={0}
          justifyContent="center"
          width="100%"
          maxWidth="1440px"
          height="125px"
          ml={10}
        >
          <Typography fontSize="20px" color="black">Sign Up</Typography>
          <Typography variant="h5" color="black" fontWeight="bold">
            Welcome On Board!
          </Typography>
        </Stack>
      </Stack>

      {/* FORM */}
      <Stack alignItems="center" justifyContent="space-between" mt={3} direction="row">
        <Stack width="50%" display={{ xs: 'none', md: 'flex' }}>
          <img width="100%" src="https://i.ibb.co/G2k63ys/login-1.png" alt="illustration" />
        </Stack>

        <Stack width={{ xs: '100%', md: '400px' }} margin="0 auto">
          <Formik
            initialValues={{
              nickname: "",
              fullname: "",
              email: "",
              password: "",
            }}
            onSubmit={(values) => handleSubmit(values)}
          >
            {({ values, handleChange }) => (
              <Form>
                <Stack alignItems="start" gap="10px" margin={{ xs: "0 1rem", md: "auto" }}>

                  <Typography fontSize="20px" variant="h5">
                    <b>Sign Up</b>
                  </Typography>
                  <Typography fontSize="14px" color="primary.main">
                    Please, fill your information below
                  </Typography>

                  {/* IMAGE PREVIEW */}
                  <Stack alignItems="center" width="100%" gap={2}>
                    <Avatar
                      src={image ? URL.createObjectURL(image) : ""}
                      sx={{ width: "6rem", height: "6rem" }}
                    />
                  </Stack>

                  <Stack px="5px">
                    <Typography fontSize="12px" mt="5px">
                      Choose your profile picture
                    </Typography>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Button
                      variant="contained"
                      component="label"
                      endIcon={<PhotoCamera />}
                      disabled={progress > 0 && progress < 100}
                    >
                      {progress > 0 && progress < 100 ? `Uploading ${progress}%` : "Upload"}
                      <input hidden accept="image/*" type="file" onChange={handleImageUpload} />
                    </Button>
                  </Stack>

                  {/* INPUTS */}
                  <TextField
                    fullWidth
                    margin="dense"
                    label="Nickname"
                    name="nickname"
                    size="small"
                    required
                    onChange={handleChange}
                    value={values.nickname}
                  />

                  <TextField
                    fullWidth
                    margin="dense"
                    label="Full Name"
                    name="fullname"
                    size="small"
                    required
                    onChange={handleChange}
                    value={values.fullname}
                  />

                  <TextField
                    fullWidth
                    margin="dense"
                    label="Email"
                    type="email"
                    name="email"
                    size="small"
                    required
                    onChange={handleChange}
                    value={values.email}
                  />

                  <TextField
                    fullWidth
                    margin="dense"
                    label="Password"
                    type="password"
                    name="password"
                    size="small"
                    required
                    onChange={handleChange}
                    value={values.password}
                  />

                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    sx={{
                      color: "white",
                      textTransform: "none",
                      width: "100px",
                      fontSize: "16px",
                      alignSelf: "end",
                      margin: "1rem",
                      mr: 0,
                    }}
                    size="small"
                  >
                    Sign Up
                  </Button>
                </Stack>
              </Form>
            )}
          </Formik>

          <Divider sx={{ width: "100%", margin: "1rem 0" }} />

          <Stack justifyContent="center" direction="row" gap="10px" margin="1rem 0">
            <Typography fontSize="16px">Already have an account?</Typography>
            <Typography component={Link} to="/log-in" fontSize="16px">
              Login
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}

export default Signup;
