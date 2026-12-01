import {
  Box,
  Button,
  Divider,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

const providers = [
  { name: "Google", icon: "G" },
  { name: "Facebook", icon: "f" },
  { name: "LinkedIn", icon: "in" },
];

export const SignInPage = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        bgcolor: "#f7f7f5",
        p: 2,
      }}
    >
      <Box
        sx={{
          width: "min(100%, 960px)",
          minHeight: 520,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
          bgcolor: "#fff",
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 12px 40px rgba(0,0,0,.10)",
        }}
      >
        {/* الصورة والعبارات */}
        <Box
          sx={{
            minHeight: { xs: 340, md: 520 },
            position: "relative",
            backgroundImage: "url('https://s.alicdn.com/@img/imgextra/i3/O1CN01Zde06j1sX0QqaSlMa_!!6000000005775-2-tps-1480-1480.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          
         
        </Box>

        {/* نموذج تسجيل الدخول */}
        <Stack
          spacing={1.5}
          sx={{
            width: "100%",
            maxWidth: 360,
            justifyContent: "center",
            mx: "auto",
            px: { xs: 3, md: 5 },
            py: 5,
          }}
        >
          <Typography variant="subtitle2" fontWeight={700} mb={0.5}>
            Sign in or create account
          </Typography>

          {providers.map((provider) => (
            <Button
              key={provider.name}
              variant="outlined"
              fullWidth
              startIcon={
                <Box component="span" sx={{ color: "#4285f4", fontWeight: 700 }}>
                  {provider.icon}
                </Box>
              }
              sx={{
                height: 38,
                justifyContent: "flex-start",
                color: "#333",
                borderColor: "#d8d8d8",
                textTransform: "none",
                fontSize: 12,
              }}
            >
              Continue with {provider.name}
            </Button>
          ))}

          <Divider sx={{ fontSize: 11, color: "#888", my: 0.5 }}>OR</Divider>

          <TextField
            size="small"
            fullWidth
            placeholder="Email or mobile number"
            type="text"
            inputProps={{ "aria-label": "Email or mobile number" }}
          />
          <TextField
            size="small"
            fullWidth
            placeholder="Password"
            type="password"
            inputProps={{ "aria-label": "Password" }}
          />

          <Button
            variant="contained"
            fullWidth
            sx={{
              bgcolor: "#d9430a",
              borderRadius: 6,
              textTransform: "none",
              "&:hover": { bgcolor: "#bd3908" },
            }}
          >
            Continue
          </Button>

          <Typography variant="caption" color="text.secondary" textAlign="center">
            By continuing, you agree to our{" "}
            <Link href="#" underline="hover">Terms</Link> and{" "}
            <Link href="#" underline="hover">Privacy Policy</Link>.
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
}

 
