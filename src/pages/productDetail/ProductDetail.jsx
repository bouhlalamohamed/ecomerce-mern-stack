

import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  IconButton,
  Rating,
  Stack,
  Typography,
} from "@mui/material";
import {
  LocalShippingOutlined,
  LockOutlined,
  SecurityOutlined,
  VolumeUpOutlined,
  GraphicEq,
  SpaOutlined,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const gallery = [
  { src: "/images/headphones-main.jpg", label: "Main view" },
  { src: "/images/headphones-side.jpg", label: "Side view" },
  { src: "/images/headphones-case.jpg", label: "Charging case" },
  { src: "/images/headphones-detail.jpg", label: "Detail" },
];

const benefits = [
  {
    icon: <VolumeUpOutlined />,
    title: "Premium Sound",
    text: "Premium sound and crystal-clear audio.",
  },
  {
    icon: <GraphicEq />,
    title: "Advanced ANC",
    text: "Advanced noise canceling for a more comfortable fit.",
  },
  {
    icon: <SpaOutlined />,
    title: "Lightweight Design",
    text: "Lightweight design for all-day comfort.",
  },
];

export const ProductDetail =()=> {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(gallery[0]);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 }  }}>
      <Grid container spacing={{ xs: 3, md: 5 }}>
        {/* image */}
        <Grid size={{ xs: 11, md: 6 }}>
          <Box
            component="img"
            src={selectedImage.src}
            alt={selectedImage.label}
            sx={{
              display: "block",
              width: "100%",
              aspectRatio: "1 / 1",
              objectFit: "cover",
              borderRadius: 3,
              bgcolor: "#f4f4f6",
            }}
          />

          <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
            {gallery.map((image) => (
              <IconButton
                key={image.src}
                onClick={() => setSelectedImage(image)}
                aria-label={image.label}
                sx={{
                  p: 0,
                  width: { xs: "25%", sm: 76 },
                  height: { xs: 68, sm: 76 },
                  overflow: "hidden",
                  border: selectedImage.src === image.src
                    ? "2px solid #333"
                    : "1px solid #e4e4e4",
                  borderRadius: 2,
                }}
              >
                <Box
                  component="img"
                  src={image.src}
                  alt={image.label}
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </IconButton>
            ))}
          </Stack>
        </Grid>

        {/* product information */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: 30, sm: 38 },
              lineHeight: 1.05,
            }}
          >
            AEROFLOW MAX
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Active Noise Canceling Headphones
          </Typography>

          <Stack direction="row"  spacing={1}  sx={{ my: 1.5 , alignItems:"center", }}>
            <Rating value={4.8} precision={0.1} readOnly size="small" />
            <Typography variant="body2">
              <b>4.8</b> | 1,450 Reviews
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} sx={{alignItems:"center",}}>
            <Typography
              color="text.secondary"
              sx={{ textDecoration: "line-through" }}
            >
              $399
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} sx={{alignItems:"center",  }}>
            <Typography
              sx={{ color: "#e98232", fontSize: 30, fontWeight: 800 }}
            >
              $299.00
            </Typography>
            <Chip
              label="Save $100"
              size="small"
              sx={{ color: "#30754a", bgcolor: "#e6f4e9" }}
            />
          </Stack>

          <Typography variant="body2" sx={{ mt: 1.5, lineHeight: 1.6 }}>
            Immerse yourself in pure sound. Experience industry-leading Active
            Noise Cancellation, 40-hour battery life, and unparalleled comfort.
          </Typography>

          <Stack spacing={1} sx={{ mt: 2 }}>
            <Button
            onClick={() => {
              navigate("/addToCart");
            }}
              variant="contained"
              fullWidth
              sx={{
                py: 1,
                borderRadius: 8,
                bgcolor: "#ed7e2f",
                "&:hover": { bgcolor: "#d96c22" },
              }}
            >
              Add to Cart
            </Button>

            <Button
              variant="contained"
              fullWidth
              sx={{
                py: 1,
                borderRadius: 8,
                bgcolor: "#34373a",
                "&:hover": { bgcolor: "#222426" },
              }}
            >
              Buy Now
            </Button>
          </Stack>

          <Typography variant="body2"  sx={{ mt: 1 ,textAlign:"center" }}>
            Free 2-Day Shipping
          </Typography>

          <Grid
            container
            spacing={1.5}
            sx={{ mt: 2, p: 2, bgcolor: "#f7f7f8", borderRadius: 2 }}
          >
            <Grid    size={{ xs: 6,  }}>
              <Stack direction="row" spacing={0.7} sx={{alignItems:"center"}}>
                <LockOutlined fontSize="small" />
                <Typography variant="caption">Secure Checkout</Typography>
              </Stack>
            </Grid>
            <Grid    size={{ xs: 6,  }}>
              <Stack direction="row" spacing={0.7} sx={{alignItems:"center"}}>
                <LocalShippingOutlined fontSize="small" />
                <Typography variant="caption">Fast Shipping</Typography>
              </Stack>
            </Grid>
            <Grid    size={{ xs: 6,  }}>
              <Stack direction="row" spacing={0.7}  sx={{alignItems:"center"}}>
                <SecurityOutlined fontSize="small" />
                <Typography variant="caption">30-Day Money Back</Typography>
              </Stack>
            </Grid>
            <Grid   size={{ xs: 6,  }}>
              <Stack direction="row" spacing={0.7} sx={{alignItems:"center"}}>
                <SecurityOutlined sx={{ fontSize: 16 }} />
                <Typography variant="caption">2-Year Warranty</Typography>
              </Stack>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* features */}
      <Box sx={{ mt: { xs: 5, md: 7 } }}>
        <Typography variant="h5"     sx={{ mb: 3 ,textAlign:"center" ,fontWeight:800}}>
          WHY AEROFLOW MAX?
        </Typography>

        <Grid container spacing={3}>
          {benefits.map((benefit) => (
            <Grid  size={{ xs: 12, sm: 4 }} key={benefit.title}>
              <Stack direction="row" spacing={1.5} sx={{alignItems:"flex-start"}}>
                <Box
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    width: 42,
                    height: 42,
                    flexShrink: 0,
                    borderRadius: "50%",
                    bgcolor: "#f2f2f3",
                  }}
                >
                  {benefit.icon}
                </Box>

                <Box>
                  <Typography sx={{fontWeight:700}}>{benefit.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {benefit.text}
                  </Typography>
                </Box>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
