import React, { useEffect, useState } from "react";
import { motion } from 'framer-motion';
import { FcAbout, FcOvertime } from 'react-icons/fc';
import { Link } from 'react-router-dom';
import { setConstraint } from "../constraints";
import { Button, Typography, Card, CardContent, Avatar, Stack, Pagination } from '@mui/material';
import axios from 'axios';

const Paginationn = ({ page, setPage, max }) => {
  const handleChange = (event, page) => setPage(page);
  return <Pagination sx={{ pt: "80px" }} count={Math.max(1, Math.ceil(max))} page={page} onChange={handleChange} />;
};

export default function LostItems() {
  const [user_info] = useState(JSON.parse(localStorage.getItem("user")));
  setConstraint(true);

  const [itemsRendered, setItemsRendered] = useState([]);
  const [page, setPage] = useState(1);
  const [maxPages, setMaxPages] = useState(1);

  useEffect(() => {
    axios.get("http://localhost:4000/items")
      .then(resp => {
        const items = Array.isArray(resp.data?.items) ? resp.data.items.slice() : [];
        // reverse without mutating original (we already copied)
        const allitems = items.reverse();
        const itemsPerPage = 9;
        const numItems = allitems.length;
        setMaxPages(Math.ceil(numItems / itemsPerPage) || 1);
        const startIndex = (page - 1) * itemsPerPage;
        const data = allitems.slice(startIndex, startIndex + itemsPerPage);

        const nodes = data.map(it => {
          const created_date = new Date(it.createdAt);
          const createdAt = `${created_date.getDate()}/${created_date.getMonth()}/${created_date.getFullYear()} ${created_date.getHours()}:${created_date.getMinutes()}`;
          if (it.type !== "Lost") return null;
          const isOwner = user_info && user_info._id === it.userId;
          return (
            <motion.div key={it._id} whileHover={{ scale: [null, 1.05, 1.05] }} transition={{ duration: 0.4 }}>
              <Card sx={{ width: '270px', height: '400px', boxShadow: '0px 4px 4px rgba(0,0,0,0.25)' }}>
                <CardContent>
                  <Stack alignItems="center" justifyContent="center" sx={{ backgroundColor: '#9CC0DF', height: 200 }}>
                    <Avatar src={Array.isArray(it.img) && it.img.length ? it.img[0] : it.img} sx={{ width: 190, height: 190 }} />
                  </Stack>
                  <Stack p="11px" gap="11px">
                    <Typography noWrap fontSize="25px" fontWeight="bold">{it.name}</Typography>
                  </Stack>
                  <Stack direction="row" width="100%" gap="15px">
                    <FcAbout />
                    <Typography noWrap fontSize="16px">{(it.description || '').toString().slice(0, 30)} ...</Typography>
                  </Stack>
                  <Stack pb="19px" pt="11px" direction="row" width="100%" gap="15px">
                    <FcOvertime />
                    <Typography ml="5px" noWrap fontSize="16px">{createdAt}</Typography>
                  </Stack>
                  <motion.div whileTap={{ scale: 0.98 }}>
                    <Button component={Link} to={`/${it.name}?cid=${it._id}&type=${it.type}/${isOwner}`} variant='contained' sx={{ textTransform: 'none', width: '140px' }}>
                      More Details
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          );
        });

        setItemsRendered(nodes.filter(Boolean));
      })
      .catch(err => {
        console.error('Error fetching items', err);
      });
  }, [page, user_info]);

  return (
    <>
      <Stack
  direction="row"
  width="100%"
  sx={{
    backgroundColor: '#FAF3E0',
    py: 3.3   // ⭐ This makes the beige area bigger
  }}
  alignItems="center"
  justifyContent="center"
>
  <Stack
    spacing={0}
    justifyContent="center"
    width="100%"
    maxWidth="1440px"
    ml={{ xs: 3, sm: 5, md: 10 }}
  >
    <Typography fontSize={{ xs: '18px', sm: '22px', md: '25px' }} color="black">
      Welcome {user_info.nickname} 👋!
    </Typography>

    <Typography
      fontSize={{ xs: '17px', sm: '21px', md: '23px' }}
      color="black"
      fontWeight="bold"
    >
      Here you can see the Lost Items
    </Typography>
  </Stack>
</Stack>


      <Stack pt="20px" direction="row" justifyContent='center' flexWrap="wrap" gap="24px" maxWidth="1440px">
        {itemsRendered}
      </Stack>

      <Paginationn page={page} setPage={setPage} max={maxPages} />
    </>
  );
}
