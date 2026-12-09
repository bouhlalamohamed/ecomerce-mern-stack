import Categories from "../../components/home/categoriesProduct/Categories.jsx";
import * as React from "react";
import {
  Box,
  Button,
  IconButton,
  Typography,
  Stack,
  Drawer,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormControlLabel,
  Checkbox,
  Radio,
  RadioGroup,
  Slider,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
import { useIsTabletOrMobile } from "../../resposiveHook/useResponsive.js";
const ORANGE = "#ff6a00";
const categories = [
  { label: "Women's Fashion", count: 12 },
  { label: "Men's Fashion", count: 8 },
  { label: "Home & Living", count: 14 },
  { label: "Electronics", count: 7 },
  { label: "Beauty & Health", count: 5 },
  { label: "Sports", count: 4 },
];

const brands = [
  { label: "Nike", count: 6 },
  { label: "Adidas", count: 5 },
  { label: "Zara", count: 4 },
  { label: "H&M", count: 4 },
  { label: "Levi's", count: 3 },
  { label: "Others", count: 22 },
];

const colors = [
  "#0b4d2c",
  "#000000",
  "#ffffff",
  "#d9d9d9",
  "#d7b48a",
  "#f4b6c2",
  "#4b1f6f",
];

const ratings = [
  { value: "any", label: "Any rating" },
  { value: "4", label: "4 & up" },
  { value: "3", label: "3 & up" },
  { value: "2", label: "2 & up" },
  { value: "1", label: "1 & up" },
];

export const FilterProducts = () => {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const isTabletOrMobile = useIsTabletOrMobile();

  const [selectedCategories, setSelectedCategories] = React.useState([]);
  const [priceRange, setPriceRange] = React.useState([50, 500]);
  const [selectedBrands, setSelectedBrands] = React.useState([]);
  const [selectedColor, setSelectedColor] = React.useState(null);
  const [rating, setRating] = React.useState("any");

  const toggleItem = (list, setList, value) =>
    setList(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    );

  const applyFilters = () => {
    const filters = {
      selectedCategories,
      priceRange,
      selectedBrands,
      selectedColor,
      rating,
    };
    console.log(filters); // logic for filter or api call
    setOpen(false);
  };

  const panelContent = (
   
      
      <Box
        sx={{
          width: 300,
          p: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderRadius: 2,
        }}
      >
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1,
            mb: 1,
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <FilterListIcon fontSize="small" />
            <Typography variant="h6" fontWeight={600} sx={{ fontWeight: 600 }}>
              Filters
            </Typography>
          </Stack>
          {isTabletOrMobile && (
            <IconButton onClick={() => setOpen(false)} aria-label="close filters">
              <CloseIcon />
            </IconButton>
          )}
        </Stack>
        <Box sx={{ flex: 1, overflowY: "auto", pr: 1 }}>
          {/* Category */}
          <Accordion
            defaultExpanded
            disableGutters
            elevation={0}
            sx={{ "&::before": { display: "none" } }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>Category</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {categories.map((c) => (
                <FormControlLabel
                  key={c.label}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mr: 0,
                    width: "100%",
                  }}
                  labelPlacement="start"
                  control={
                    <Checkbox
                      size="small"
                      checked={selectedCategories.includes(c.label)}
                      onChange={() =>
                        toggleItem(
                          selectedCategories,
                          setSelectedCategories,
                          c.label,
                        )
                      }
                    />
                  }
                  label={
                    <Typography variant="body2">{`${c.label} (${c.count})`}</Typography>
                  }
                />
              ))}
            </AccordionDetails>
          </Accordion>
          {/* Price */}
          <Accordion
            defaultExpanded
            disableGutters
            elevation={0}
            sx={{ "&::before": { display: "none" } }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>Price Range</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Slider
                value={priceRange}
                min={0}
                max={1000}
                step={10}
                onChange={(_, v) => setPriceRange(v)}
                valueLabelDisplay="auto"
              />
              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography variant="body2">${priceRange[0]}</Typography>
                <Typography variant="body2">${priceRange[1]}</Typography>
              </Stack>
            </AccordionDetails>
          </Accordion>
          {/* Brand */}
          <Accordion
            defaultExpanded
            disableGutters
            elevation={0}
            sx={{ "&::before": { display: "none" } }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>Brand</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {brands.map((b) => (
                <FormControlLabel
                  key={b.label}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mr: 0,
                    width: "100%",
                  }}
                  labelPlacement="start"
                  control={
                    <Checkbox
                      size="small"
                      checked={selectedBrands.includes(b.label)}
                      onChange={() =>
                        toggleItem(selectedBrands, setSelectedBrands, b.label)
                      }
                    />
                  }
                  label={
                    <Typography variant="body2">{`${b.label} (${b.count})`}</Typography>
                  }
                />
              ))}
            </AccordionDetails>
          </Accordion>
          {/* Color */}
          <Accordion
            defaultExpanded
            disableGutters
            elevation={0}
            sx={{ "&::before": { display: "none" } }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>Color</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
                {colors.map((c) => (
                  <Box
                    key={c}
                    role="button"
                    aria-label={`color ${c}`}
                    onClick={() =>
                      setSelectedColor(selectedColor === c ? null : c)
                    }
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      bgcolor: c,
                      cursor: "pointer",
                      border: "1px solid",
                      borderColor: "divider",
                      outline:
                        selectedColor === c
                          ? `2px solid ${theme.palette.success.main}`
                          : "none",
                      outlineOffset: 2,
                    }}
                  />
                ))}
              </Stack>
            </AccordionDetails>
          </Accordion>
          {/* Rating */}
          <Accordion
            defaultExpanded
            disableGutters
            elevation={0}
            sx={{ "&::before": { display: "none" } }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>Rating</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <RadioGroup
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                {ratings.map((r) => (
                  <FormControlLabel
                    key={r.value}
                    value={r.value}
                    control={<Radio size="small" />}
                    label={<Typography variant="body2">{r.label}</Typography>}
                  />
                ))}
              </RadioGroup>
            </AccordionDetails>
          </Accordion>
        </Box>
        <Divider sx={{ my: 2 }} />
        <Button
          fullWidth
          variant="contained"
          color="success"
          onClick={applyFilters}
          sx={{
            bgcolor: ORANGE,
            "&:hover": { bgcolor: "#e55f00" },
            textTransform: "none",
            borderRadius: 1,
            whiteSpace: "nowrap",
            fontWeight: 600,
          }}
        >
          Apply filters
        </Button>
      </Box>
    
  );

  return (
    <>
      <Categories /> {/*product categories */}
     
      {/* Desktop: sidebar fixed */}
      {!isTabletOrMobile && (
        <Box
          sx={{
            borderRight: "1px solid",
            borderColor: "divider",
            height: "82vh",
            position: "sticky",
            top: 116,
            borderRadius: 2,
            border: "1px solid #e0e0e0",

            

            p: 0,
            mt: 2,
            ml: 2,
          }}
        >
          {panelContent}
        </Box>
      )}
      {/* Mobile: button + drawer */}
      {isTabletOrMobile && (
        <>
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            onClick={(e) => {
              e.currentTarget.blur();
              setOpen(true);
            }}
            sx={{ height: "50px", mt: 2, ml: 1, width: "90%", color: "black",
              border:`1px solid #e0e0e0`,
            textTransform: "none",
                 
             }}
          >
            Filters
          </Button>
          <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
            {panelContent}
          </Drawer>
        </>
      )}
    </>
  );
};
