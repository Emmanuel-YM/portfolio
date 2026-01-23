import { Box } from '@mui/material';
import { Navbar } from './components';
import {
  Hero,
  About,
  Experience,
  Projects,
  Skills,
  Education,
  Contact,
  Footer,
} from './sections';

function App() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </Box>
  );
}

export default App;
