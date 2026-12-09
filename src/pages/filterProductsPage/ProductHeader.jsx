import { Box, Breadcrumbs, Link, Typography } from "@mui/material";
import { useIsTabletOrMobile } from "../../resposiveHook/useResponsive";

// color #e0e0e0
export default function ProductsHeader() {
  const isTabletOrMobile = useIsTabletOrMobile();
  
  return (
    <Box
      sx={{
        height: "100px",
        px: { xs: 2, sm: 3 },
        py: 1,
        bgcolor: "#faf9f6",
        color: "#173c32",
        fontFamily: "Arial, sans-serif",
        border: "1px solid #e0e0e0",
        flexGrow: 1,
        mt: 2,
        borderRadius: 2,
        width: "90%",
        // mr: isTabletOrMobile ? 0 : 2,
      }}
    >
      <Breadcrumbs
        separator="/"
        aria-label="breadcrumb"
        sx={{
          mb: 0.5,
          fontSize: 11,
          color: "#707875",
          "& .MuiBreadcrumbs-separator": { mx: 0.8 },
        }}
      >
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>
        <Typography sx={{ fontSize: 11, color: "inherit" }}>
          Shop
        </Typography>
      </Breadcrumbs>

      <Typography
        component="h1"
        sx={{ fontSize: 27, fontWeight: 700, lineHeight: 1.2 }}
      >
        Products
      </Typography>

      <Typography sx={{ mt: 0.5, fontSize: 11, color: "#303b37" }}>
        Discover stylish and high-quality products for your everyday life.
      </Typography>
    </Box>
  );
}
