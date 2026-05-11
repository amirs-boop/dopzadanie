import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import { Routes, Route } from 'react-router';
import { NavBar } from './components/NavBar/NavBar';
import { BurgerPage } from './pages/BurgerPage/BurgerPage';

function App() {
  return (
    <>
      <CssBaseline />
      <NavBar />
      <Container maxWidth="lg">
        <Routes>
          <Route path="/" element={<BurgerPage />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
