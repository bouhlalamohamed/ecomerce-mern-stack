import { Box } from "@mui/material";
import { FilterProducts } from "./filterProducts";
import ProductsHeader from "./ProductHeader";
import { useIsTabletOrMobile } from "../../resposiveHook/useResponsive";
import { ProductCard } from "../../components/home/products/ProductCard";

export const FilterProductsPage = () => {
  const isTabletOrMobile = useIsTabletOrMobile();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: isTabletOrMobile ? "column" : "row",
        // gap: 1,
        justifyContent: isTabletOrMobile ? "center" : "",
        alignItems: isTabletOrMobile ? "center" : "",
      }}
    >
      <FilterProducts />
      <Box
        sx={{
          m: 0,
          p: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ProductsHeader />
        <ProductCard />
      </Box>
    </Box>
  );
};
