import React from 'react'
import { Link, Stack, Typography } from '@mui/material'
import { BsFacebook, BsInstagram, BsTwitter } from 'react-icons/bs'

const Footer = () => {
    return (
        <Stack width="100%" sx={{ pt: '0px' }}>
            <Stack
                width="100%"
                height="90px"
                sx={{ backgroundColor: '#F6F8F8' }}
                py="10px"
                px="30px"
                justifyContent="center"
            >
                <Stack
                >
                    <Typography
                        fontSize="16px"
                        fontWeight="bold"
                        color="black"
                        alignSelf="center"
                    >
                        © 2025 Made in GGSIPU
                    </Typography>

                    <Stack
                        direction="row"
                        gap="15px"
                        justifyContent="flex-end"
                        alignSelf="center"
                    >
                        <a target="_blank" rel='noreferrer' href="https://www.instagram.com/">
                            <BsInstagram fontSize="30px" color="black" />
                        </a>
                        <a target="_blank" rel='noreferrer' href="https://www.facebook.com/">
                            <BsFacebook fontSize="30px" color="black" />
                        </a>
                        <a target="_blank" rel='noreferrer' href="https://www.twiter.com/">
                            <BsTwitter fontSize="30px" color="black" />
                        </a>
                    </Stack>
                </Stack>
                <Link
                    href="https://github.com"
                    target="_blank"
                    sx={{
                        fontSize: '12px',
                        color: 'black',
                        margin: 'auto',
                        opacity: '50%',
                    }}
                >
                    GitHub link
                </Link>
            </Stack>
        </Stack>
    )
}

export default Footer
