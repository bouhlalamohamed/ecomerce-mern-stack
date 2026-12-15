// Cart.jsx
import { useState, useMemo } from "react";
import {
  Box,
  Stack,
  Card,
  CardMedia,
  Typography,
  IconButton,
  Divider,
  Paper,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Grid,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const SHIPPING_OPTIONS = {
  pickup: { label: "Store pickup (in 2h) • Free", price: 0 },
  delivery: { label: "Delivery at home (1-3 days) • $9.99", price: 9.99 },
};

const INITIAL_ITEMS = [
  {
    id: 1,
    name: "Xiaomi 365",
    sku: "#01a2332a2a2a2a",
    color: "White // Extras Sport Tire + Battery High 100",
    price: 484.99,
    qty: 1,
    image: "/images/xiaomi-365.png",
  },
  {
    id: 2,
    name: "Ninebot E52",
    sku: "#01a2333333a2a2",
    color: "Black // Extras Full Tire",
    price: 489.99,
    qty: 3,
    image: "/images/ninebot-e52.png",
  },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const AddToCart = () => {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [shippingMode, setShippingMode] = useState("pickup");

  const changeQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item,
      ),
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items],
  );

  const shippingCost = SHIPPING_OPTIONS[shippingMode].price;
  const total = subtotal + shippingCost;

  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", p: { xs: 2, md: 4 } }}>
      {/* العنوان */}
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          My Cart
        </Typography>
        <Button startIcon={<ArrowBackIcon />} variant="text">
          Continue shopping
        </Button>
      </Stack>

      {/* قائمة المنتجات */}
      <Stack spacing={2}>
        {items.length === 0 && (
          <Typography sx={{ color: "text.secondary" }}>
            Your cart is empty.
          </Typography>
        )}

        {items.map((item) => (
          <Card
            key={item.id}
            variant="outlined"
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              p: 2,
              gap: 2,
              position: "relative",
            }}
          >
            <CardMedia
              component="img"
              image={item.image}
              alt={item.name}
              sx={{
                width: { xs: "100%", sm: 120 },
                height: 100,
                objectFit: "contain",
              }}
            />

            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontWeight: 600 }}>{item.name}</Typography>
              <Typography
                variant="caption"
                sx={{ display: "block", color: "text.secondary" }}
              >
                {item.sku}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {item.color}
              </Typography>
            </Box>

            <Typography sx={{ minWidth: 120 }}>
              {currency.format(item.price)}
            </Typography>

            <Stack direction="row" sx={{ alignItems: "center" }}>
              <IconButton
                size="small"
                onClick={() => changeQty(item.id, -1)}
                disabled={item.qty <= 1}
                aria-label="decrease quantity"
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
              <Typography sx={{ mx: 1, minWidth: 20, textAlign: "center" }}>
                {item.qty}
              </Typography>
              <IconButton
                size="small"
                onClick={() => changeQty(item.id, 1)}
                aria-label="increase quantity"
              >
                <AddIcon sx={{ fontSize: "small" }} />
              </IconButton>
            </Stack>

            <Typography
              sx={{ fontWeight: 700, minWidth: 110, textAlign: "right" }}
            >
              {currency.format(item.price * item.qty)}
            </Typography>

            <IconButton
              size="small"
              onClick={() => removeItem(item.id)}
              aria-label="remove item"
              sx={{
                position: { xs: "absolute", sm: "static" },
                top: 8,
                right: 8,
              }}
            >
              <CloseIcon sx={{ fontSize: "small" }} />
            </IconButton>
          </Card>
        ))}
      </Stack>

      {/* الشحن والملخص */}
      <Grid
        container
        sx={{ spacing: 2, mt: 4, display: "flex", alignItems: "center" }}
      >
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper variant="outlined" sx={{ p: 6 }}>
            <Typography sx={{ fontWeight: 600, mb: 1 }}>
              Choose shipping mode:
            </Typography>
            <RadioGroup
              value={shippingMode}
              onChange={(e) => setShippingMode(e.target.value)}
            >
              {Object.entries(SHIPPING_OPTIONS).map(([key, opt]) => (
                <FormControlLabel
                  key={key}
                  value={key}
                  control={<Radio color="error" />}
                  label={opt.label}
                />
              ))}
            </RadioGroup>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2">Subtotal</Typography>
              <Typography variant="body2">
                {currency.format(subtotal)}
              </Typography>
            </Stack>
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2">Shipping</Typography>
              <Typography variant="body2">
                {shippingCost === 0 ? "Free" : currency.format(shippingCost)}
              </Typography>
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", mb: 2 }}
            >
              <Typography sx={{ fontWeight: 700 }}>Total</Typography>
              <Typography sx={{ fontWeight: 700 }}>
                {currency.format(total)}
              </Typography>
            </Stack>
            <Button
              fullWidth
              variant="contained"
              sx={{
                bgcolor: "error.main",
                "&:hover": { bgcolor: "error.dark" },
              }}
              size="large"
              disabled={items.length === 0}
            >
              Checkout {currency.format(total)}
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
