import React, { useEffect, useState } from "react";
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button, Typography, Card, CardContent, Avatar, Stack } from '@mui/material';

export default function MyListings() {
  const [items, setItems] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    axios.get('http://localhost:4000/items')
      .then(resp => {
        const all = Array.isArray(resp.data?.items) ? resp.data.items : [];
        const mine = all.filter(i => i.userId === user._id).reverse();
        setItems(mine);
      })
      .catch(err => console.error('mylistings fetch err', err));
  }, []);

  return (
    <>
      <Typography variant="h5">My Listings</Typography>
      <Stack direction="row" flexWrap="wrap" gap={2}>
        {items.map(it => (
          <Card key={it._id} sx={{ width: 250 }}>
            <CardContent>
              <Avatar src={Array.isArray(it.img) && it.img.length ? it.img[0] : it.img} sx={{ width: 120, height: 120 }} />
              <Typography>{it.name}</Typography>
              <Button component={Link} to={`/${it.name}?cid=${it._id}&type=${it.type}/true`}>Details</Button>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </>
  );
}
