import {
  Box,
  Card,
  CardMedia,
  IconButton,
  Typography,
} from "@mui/material";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { useNavigate } from "react-router-dom";
const border="3px solid red"
const products = [
  { id: 1, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 2, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 3, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
  { id: 4, name: "لابتوب محمول بشاشة عالية الجودة", price: 880 },
];
export const ProductCard=()=>{
  const navigate = useNavigate();
  return (
    <Box sx={{mt:7, display: "flex", gap: 2 ,flexWrap:"wrap",justifyContent:"center",}}>
      {products.map((produc,index) => (
    <Card
    onClick={()=>{navigate(`/productDetail/${produc.id}`)}}
    key={index}
      elevation={7}
      sx={{
        width: {xs:"40%",sm:"30%",md:"25%",lg:220},
        p: 1,
        borderRadius: 2,
        bgcolor: "#fff",
        fontFamily: "Arial, sans-serif",
         overflow: "hidden",
         
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          image="https://s.alicdn.com/@sc04/kf/H6534e8e739404144bab11f095a4ae082W.jpg_350x350.jpg"
          alt="MacBook Pro product"
          sx={{
            width: "100%",
            height: 210,
            objectFit: "cover",
            borderRadius: 1.5,
            transition: "transform 0.3s ease",
      "&:hover": {
        transform: "scale(1.08)",
      },
          }}
        />

        <IconButton
          aria-label="تكبير الصورة"
          sx={{
            position: "absolute",
            bottom: 8,
            left: 8,
            width: 38,
            height: 38,
            bgcolor: "#fff",
            boxShadow: 1,
            "&:hover": { bgcolor: "#f5f5f5" },
          }}
        >
          <ZoomInIcon fontSize="small" />
        </IconButton>
      </Box>

      <Typography
        sx={{
          mt: 1,
          fontSize: 14,
          lineHeight: 1.25,
          color: "#303030",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        NEW USMACBook Pro 16&quot; M5 M5 Pro/M5 for Chips 48GB RAM 2TB SSD 18 CPU/40 GPU...
      </Typography>

      <Typography sx={{ mt: 1, fontSize: 19, fontWeight: 800, color: "#111" }}>
        MAD 5,498.67
      </Typography>

      <Typography sx={{ fontSize: 13, color: "#555" }}>
        MOQ: 3 units
      </Typography>

      <Typography sx={{ fontSize: 13, color: "#777" }}>
        US
      </Typography>
    </Card> ))}
    </Box>
  )
}
