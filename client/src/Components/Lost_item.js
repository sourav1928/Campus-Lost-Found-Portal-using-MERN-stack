import React, { useState } from "react";
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Container, Paper, Grid, Button, Typography, Stack, TextField, Select, InputLabel, MenuItem, FormHelperText, FormControl
} from '@mui/material';
import { Field, Formik, Form } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';

const LostItem = () => {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const usertoken = window.localStorage.getItem("token");
  const getUserId = () => {
    const user = JSON.parse(window.localStorage.getItem('user'));
    return user ? user._id : null;
  };

  const config = { headers: { token: usertoken } };

  const [formFiles, setFormFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);

  const schema = Yup.object().shape({
    name: Yup.string().required('Item name is required'),
    description: Yup.string().required('Description is required'),
    type: Yup.string().required('Item type is required'),
    location: Yup.string().required('Location is required'),
    date: Yup.string().required('Date is required'),
    number: Yup.string().required('Phone number is required'),
  });

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    setFormFiles(files);
    setPreviewUrls(files.map(f => URL.createObjectURL(f)));
  };

  const handleSubmit = async (values) => {
    try {
      await schema.validate(values, { abortEarly: false });
    } catch (error) {
      const errorMessages = error.inner.map((err) => err.message);
      toast.error(errorMessages.join('\n'));
      return;
    }

    if (!formFiles || formFiles.length === 0) {
      toast.error('Please upload at least one image');
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("userId", getUserId());
    formData.append("description", values.description);
    formData.append("type", values.type);
    formData.append("location", values.location);
    formData.append("date", values.date);
    formData.append("number", values.number);

    formFiles.forEach((file) => formData.append("img", file));

    try {
      const res = await axios.post("http://localhost:4000/items/newItem", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          token: usertoken,
        },
        onUploadProgress: (p) => {
          try {
            setProgress(Math.round((p.loaded * 100) / p.total));
          } catch {}
        }
      });

      if (res.data && res.data.ok) {
        toast.success('Item listed successfully.');
        setLoading(false);
        window.location.href = "/mylistings";
      } else {
        toast.error('Something went wrong.');
        setLoading(false);
      }
    } catch (err) {
      console.error('post item error', err);
      toast.error('Oops! Something went wrong.');
      setLoading(false);
    }
  };

  return (
    <Stack width="100%" pt="60px" alignItems="center">
      <Typography fontSize="30px">Post a lost/found item</Typography>
      <Container component="main" maxWidth="sm" sx={{ mb: 4 }}>
        <Paper variant="outlined" sx={{ my: 4, p: 4 }}>
          <Formik
            initialValues={{
              name: '',
              description: '',
              type: '',
              location: '',
              date: '',
              number: ''
            }}
            onSubmit={(values) => handleSubmit(values)}
          >
            {({ values, handleChange }) => (
              <Form>
                <Stack spacing={2}>
                  <div>
                    <Typography variant="h6">Pictures</Typography>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageChange}
                    />
                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                      {previewUrls.map((u, i) => (
                        <img key={i} src={u} style={{ width: 80, height: 80, objectFit: 'cover' }} alt="preview" />
                      ))}
                    </div>
                  </div>

                  <TextField name="name" label="Item name" size="small" value={values.name} onChange={handleChange} required />
                  <TextField name="description" label="Description" multiline value={values.description} onChange={handleChange} required />
                  <TextField name="location" label="Location" value={values.location} onChange={handleChange} required />
                  <TextField name="date" label="Date" value={values.date} onChange={handleChange} required />
                  <TextField name="number" label="Contact number" value={values.number} onChange={handleChange} required />

                  <FormControl>
                    <InputLabel id="type-label">Item Type</InputLabel>
                    <Select labelId="type-label" name="type" value={values.type} onChange={handleChange}>
                      <MenuItem value="Lost">Lost</MenuItem>
                      <MenuItem value="Found">Found</MenuItem>
                    </Select>
                    <FormHelperText>Choose Lost or Found</FormHelperText>
                  </FormControl>

                  <Button type="submit" variant="contained">Create post</Button>
                </Stack>
              </Form>
            )}
          </Formik>
        </Paper>
      </Container>
    </Stack>
  );
};

export default LostItem;
