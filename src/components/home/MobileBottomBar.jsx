import { useState } from "react";
import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import LocalGroceryStoreOutlinedIcon from "@mui/icons-material/LocalGroceryStoreOutlined";
import InsertCommentOutlinedIcon from "@mui/icons-material/InsertCommentOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { useNavigate } from "react-router-dom";
import {setShowCategories} from "../../store/showCategoriesSlice";
import {  useDispatch } from "react-redux";

export default function MobileBottomBar() {
  const [value, setValue] = useState(0);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <Paper
      elevation={8}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        borderTop: "1px solid #eee",

        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <BottomNavigation
        value={value}
        onChange={(_, newValue) => setValue(newValue)}
        showLabels
        sx={{
          height: 58,
          "& .MuiBottomNavigationAction-root": {
            minWidth: 0,
            padding: "6px 0",
            color: "#555",
          },
          "& .Mui-selected": {
            color: "#f58220",
          },
          "& .MuiBottomNavigationAction-label": {
            fontSize: "10px",
            whiteSpace: "nowrap",
          },
          "& .MuiBottomNavigationAction-label.Mui-selected": {
            fontSize: "10px",
          },
          "& .MuiSvgIcon-root": {
            fontSize: 21,
          },
        }}
      >
        <BottomNavigationAction label="Home" icon={<HomeOutlinedIcon />} />
        <BottomNavigationAction
          onClick={() => dispatch(setShowCategories(true))}
          label="Categories"
          icon={<GridViewOutlinedIcon />}
        />
        <BottomNavigationAction
          label="Messages"
          icon={<InsertCommentOutlinedIcon />}
        />
        <BottomNavigationAction
          label="Cart"
          icon={<LocalGroceryStoreOutlinedIcon />}
        />
        <BottomNavigationAction
          label="My Pofile"
          icon={<AccountCircleOutlinedIcon />}
          onClick={() => navigate("signin")}
        />
      </BottomNavigation>
    </Paper>
  );
}
