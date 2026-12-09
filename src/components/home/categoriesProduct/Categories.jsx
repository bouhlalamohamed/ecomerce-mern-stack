
import * as React from "react";
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Grid,
  Avatar,
  Badge,
  Card,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import StarIcon from "@mui/icons-material/Star";
import CheckroomIcon from "@mui/icons-material/Checkroom";
import DevicesIcon from "@mui/icons-material/Devices";
import HomeIcon from "@mui/icons-material/Home";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import DiamondIcon from "@mui/icons-material/Diamond";
import { useSelector, useDispatch } from "react-redux";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import { setShowCategories } from "../../../../src/store/showCategoriesSlice.js";

const menuItems = [
  { label: "Categories for you", icon: <StarIcon /> },
  { label: "Apparel & Accessories", icon: <CheckroomIcon /> },
  { label: "Consumer Electronics", icon: <DevicesIcon /> },
  { label: "Home & Garden", icon: <HomeIcon /> },
  { label: "Sports & Entertainment", icon: <SportsSoccerIcon /> },
  { label: "Jewelry, Eyewear & Watches", icon: <DiamondIcon /> },
];

const categories = [
  { name: "Smart Watches", img: "/images/smartwatch.jpg", hot: true },
  { name: "Laptops", img: "/images/laptop.jpg", hot: true },
  { name: "Smartphones", img: "/images/phone.jpg", hot: true },
  { name: "Cars", img: "/images/car.jpg", hot: false },
  { name: "Mobile Phones", img: "/images/mobile.jpg", hot: false },
  { name: "Hoodies", img: "/images/hoodie.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
  { name: "Dresses", img: "/images/dress.jpg", hot: false },
];

export default function Categories() {
  const dispatch = useDispatch();
  const showCategories = useSelector((state) => state.showCategories.open);
  const [selected, setSelected] = React.useState(0);
  const scrollRef = React.useRef(null);
  const scrollMenu = (dir) =>
    scrollRef.current?.scrollBy({ left: dir * 160, behavior: "smooth" });

  if (!showCategories) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        zIndex: 100,
      }}
    >
      <Card
        sx={{
          position: "absolute",
          top: { xs: 60, sm: 80, md: 150 },
          left: "50%",
          transform: "translateX(-50%)",
          width: { xs: "100%", sm: "90%", md: "80%" },
          maxWidth: 1200,
          height: { xs: "100%", sm: "80vh", md: 400 },
          borderRadius: { xs: 0, md: "20px" },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          overflow: "hidden",
          zIndex: 10,
        }}
      >
        <IconButton
          onClick={() => dispatch(setShowCategories(false))}
          sx={{ position: "absolute", top: 8, right: 8, zIndex: 11 }}
          aria-label="Close categories"
        >
          <CloseIcon />
        </IconButton>

        {/* menu items */}
        <Box
          ref={scrollRef}
          sx={{
            width: { xs: "100%", md: 260, lg: 300 },
            flexShrink: 0,
            borderRight: { md: "1px solid #e0e0e0" },
            borderBottom: { xs: "1px solid #e0e0e0" },
            borderColor: "#e0e0e0",
            overflowX: { xs: "auto", md: "hidden" },
            overflowY: { md: "auto" },
            pr: { xs: 6, md: 0 }, // room for the close button on mobile
            display: { xs: "flex", md: "block" },
            justifyContent: "space-between",

            scrollbarWidth: "none", // Firefox
            "&::-webkit-scrollbar": { display: "none" }, // Chrome/Safari
          }}
        >
          {/*  button scroll left */}
          <IconButton
            onClick={() => scrollMenu(-1)}
            size="large"
            aria-label="Scroll left"
            sx={{
              display: { xs: "flex", md: "none" },
              flexShrink: 0,
              ml: 0.5,
              position: "absolute",
              top: 5,
              left: 8,
              zIndex: 11,
            }}
          >
            <ChevronLeftIcon />
          </IconButton>

          <List
            sx={{
              display: "flex",
              flexDirection: { xs: "row", md: "column" },
              p: { xs: 1, md: 0 },
              whiteSpace: "nowrap",
              mt: { xs: 4, md: 1, lg: 1 },
            }}
          >
            {menuItems.map((item, i) => (
              <ListItemButton
                key={item.label}
                selected={selected === i}
                onClick={() => setSelected(i)}
                sx={{
                  borderRadius: 7,
                  mx: { xs: 0.5, md: 1 },
                  flexShrink: 0,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 36,
                    display: { xs: "none", md: "flex" },
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: { variant: "body2", noWrap: true },
                  }}
                />
              </ListItemButton>
            ))}
          </List>

          {/*  button scroll right */}
          <IconButton
            onClick={() => scrollMenu(1)}
            size="large"
            aria-label="Scroll right"
            sx={{
              display: { xs: "flex", md: "none" },
              flexShrink: 0,
              mr: 0.5,
              position: "absolute",
              top: 5,
              right: 30,
              zIndex: 11,
            }}
          >
            <ChevronRightIcon />
          </IconButton>
        </Box>

        {/* products */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            p: { xs: 2, md: 3 },
            overflowY: "auto",
            
          }}
        >
          <Typography
            variant="h6"
            sx={{ mb: 2, fontWeight: 600, pr: { xs: 5, md: 0 } }}
          >
            {menuItems[selected].label}
          </Typography>

          <Grid container spacing={{ xs: 0, md: 1 }} >
            {categories.map((cat) => (
              <Grid
                size={{ xs: 3, sm: 2, md: 3, lg: 2 }}
                key={cat.name}
                sx={{ textAlign: "center" }}
              >
                <Badge
                  color="warning"
                  variant="dot"
                  invisible={!cat.hot}
                  overlap="circular"
                  anchorOrigin={{ vertical: "top", horizontal: "right" }}
                >
                  <Avatar
                    src={cat.img}
                    alt={cat.name}
                    sx={{
                      width: { xs: 72, sm: 84, md: 96 },
                      height: { xs: 72, sm: 84, md: 96 },
                      mx: "auto",
                      bgcolor: "#f5f5f5",
                      cursor: "pointer",
                      transition: "transform .2s",
                      "&:hover": { transform: "scale(1.05)" },
                    }}
                  />
                </Badge>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {cat.name}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Card>
    </Box>
  );
}
