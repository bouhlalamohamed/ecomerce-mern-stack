import * as React from "react";
import {
  Box, Grid, Card, CardContent, CardHeader, Avatar, Typography, Stack,
  Button, Chip, Tabs, Tab, Divider, LinearProgress, IconButton, Badge
} from "@mui/material";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
 
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CreditCardIcon from "@mui/icons-material/CreditCard";

const stats = [
  { label: "Unread messages", value: 0, icon: <ChatBubbleOutlineOutlinedIcon /> },
  { label: "New quotes", value: 0, icon: <RequestQuoteOutlinedIcon /> },
  { label: "Coupons", value: 0, icon: <LocalOfferOutlinedIcon /> },
];

const orderTabs = [
  "All", "Confirming", "Unpaid", "Preparing to ship",
  "Delivering", "Refunds & aftersales", "Completed",
];

export const ProfileDashboard = ()=> {
  const [tab, setTab] = React.useState(0);
  const profileProgress = 0; // 0 of 2 steps done

  return (
    <Box sx={{ p: { xs: 1.5, sm: 2, md: 3 }, bgcolor: "#f5f6f8", minHeight: "100vh" }}>
      <Grid container spacing={{ xs: 2, md: 3 }}>

        {/* Profile header */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ p:4  ,borderRadius:5}}>
            <CardContent >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                
                spacing={2}
                sx={{ justifyContent:"space-between" ,  alignItems:{ xs: "flex-start", sm: "center" }}}
              >
                <Stack direction="row" spacing={2} sx={{alignItems:"center"}}>
                  <Avatar sx={{ width: 56, height: 56, bgcolor: "#ff9800" }}>A</Avatar>
                  <Box>
                    <Typography variant="h6"  sx={{fontWeight:600}}>annas</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Profile · Tax information
                    </Typography>
                  </Box>
                </Stack>
                <Button variant="outlined" startIcon={<SupportAgentIcon />} size="small">
                  Online support
                </Button>
              </Stack>

              <Divider sx={{ my: 2 }} />

              {/* Stats: 3 columns on all sizes, compact on mobile */}
              <Grid container spacing={1}>
                {stats.map((s) => (
                  <Grid key={s.label} size={{ xs: 4 }}>
                    <Stack  spacing={0.5} sx={{ textAlign: "center" ,alignItems:"center" }}>
                      <Badge badgeContent={s.value} sx={{color:"primary"}} showZero>
                        {s.icon}
                      </Badge>
                      <Typography variant="caption" sx={{ color:"text.secondary"}}>
                        {s.label}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Favorites */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: "100%"  ,borderRadius:5}}>
            <CardHeader
              title="Favorites"
               
              slotProps={{ title: { variant: "subtitle1", sx: { fontWeight: 600 } } }}
              ///////////////////////////////////////////
            />
            <CardContent sx={{ textAlign: "center", py: 4 }}>
              <FavoriteBorderIcon color="disabled" sx={{ fontSize: 40 }} />
              <Typography variant="body2" sx={{color:"text.secondary" , mt:1}}>
                No favorites yet
              </Typography>
              <Button size="small" sx={{ mt: 1 }}>Explore</Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Complete profile */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{p:0.8 ,borderRadius:5}}>
            <CardHeader
              title={`Complete your profile (${profileProgress}/2)`}
               
              slotProps={{ title: { variant: "subtitle1", sx: { fontWeight: 600 } } }}

            />
            <CardContent>
              <LinearProgress variant="determinate" value={(profileProgress / 2) * 100} sx={{ mb: 2 }} />
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
              >
                <Box sx={{ flex: 1, p: 2, border: "1px solid #e0e0e0", borderRadius: 2 }}>
                  <Stack direction="row" spacing={1} sx={{alignItems:"center" }}>
                    <LocationOnOutlinedIcon fontSize="small" />
                    <Typography variant="body2" sx={{fontWeight:600}}>Add your address</Typography>
                  </Stack>
                  <Typography variant="caption" color="error">
                              No free shipping on your first order ................
                  </Typography>
                  <Button size="small" sx={{ mt: 1  }}>Add</Button>
                </Box>


                <Box sx={{ flex: 1, p: 2, border: "1px solid #e0e0e0", borderRadius: 2 }}>
                  <Stack direction="row" spacing={1} sx={{alignItems:"center"}}>
                    <CreditCardIcon fontSize="small" />
                    <Typography variant="body2" sx={{fontWeight:600}}>Add a payment card</Typography>
                  </Stack>
                  <Typography variant="caption" color="text.secondary">
                    3% processing fee on 1st order with eligible cards
                  </Typography>
                  <Button size="small" sx={{ mt: 1 }}>Add</Button>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Browsing history */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{borderRadius:5}}>
            <CardHeader
              title="Browsing history"
              action={<Button size="small">View all</Button>}
             
              slotProps={{ title: { variant: "subtitle1", sx: { fontWeight: 600 } } }}

            />
            <CardContent>
              <Stack direction="row" spacing={2} sx={{ overflowX: "auto", pb: 1 }}>
                {[1, 2].map((i) => (
                  <Box
                    key={i}
                    sx={{
                      minWidth: 140,
                      width: { xs: "45%", sm: 140 ,lg: "auto"},
                      flexShrink: 0,
                      border: "1px solid #e0e0e0",
                      borderRadius: 2,
                      p: 1,
                    }}
                  >
                    <Box sx={{ height: 90, bgcolor: "#eee", borderRadius: 1, mb: 1 }} />
                    <Typography variant="caption" noWrap display="block">
                      MOQ 10,  ·  Order: 2 units
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Orders */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{borderRadius:5}}>
            <CardHeader
              title="Orders"
              action={<Button size="small">View all</Button>}
             
              slotProps={{ title: { variant: "subtitle1", sx: { fontWeight: 600 } } }}

            />
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{ px: 2, borderBottom: 1, borderColor: "divider" }}
            >
              {orderTabs.map((t) => <Tab key={t} label={t} sx={{ textTransform: "none" }} />)}
            </Tabs>
            <CardContent sx={{ textAlign: "center", py: 5 }}>
              <Typography variant="body2" color="text.secondary">No orders yet</Typography>
              <Button variant="contained" size="small" sx={{ mt: 2 }}>Order on Alibaba.com</Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Promotion */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: "100%", bgcolor: "#fff3e0" ,  borderRadius:5}}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Promotion
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Bring your site to next level
              </Typography>
              <Chip label="Limited offer" color="warning" size="small" />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
