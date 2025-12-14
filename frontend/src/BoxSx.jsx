import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';

export default function BoxSx({ children }) {
  const theme = createTheme({
    palette: {
      primary: {
        main: '#172029ff',
        dark: '#0066CC',
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: "100%",
          minHeight: 700,
          borderRadius: 10,
          bgcolor: 'primary.main',
          justifyItems: "center",
          paddingTop: 4,
          marginTop: 10
          
        }}
      >
        {children}
      </Box>
    </ThemeProvider>
  );
}
