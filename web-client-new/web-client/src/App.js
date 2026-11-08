import React, { useCallback, useRef, useState } from 'react';
import { Box, Button, Chip, Collapse, Container, IconButton, Snackbar, Tooltip, Typography } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import PredictionCard from './PredictionCard';
import NextFightCard from './NextFightCard';
import { alpha, colors, gradients } from './theme';
import { useColorMode } from './ColorMode';
import { useKonami, useAwayTitle, launchConfetti } from './easterEggs';

const REPO_URL = 'https://github.com/bradark/mmath.xyz';

function Header({ onSecretPunch }) {
  const clicks = useRef([]);
  const [punching, setPunching] = useState(false);
  const { mode, toggle } = useColorMode();

  // Five quick taps on the glove throws a punch.
  const handleLogoClick = () => {
    const now = Date.now();
    clicks.current = [...clicks.current.filter((t) => now - t < 1500), now];
    setPunching(true);
    setTimeout(() => setPunching(false), 500);
    if (clicks.current.length >= 5) {
      clicks.current = [];
      onSecretPunch();
    }
  };

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        backdropFilter: 'saturate(180%) blur(16px)',
        backgroundColor: alpha(colors.bg, 0.7),
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', height: 64, gap: 1.5 }}>
        <Box
          onClick={handleLogoClick}
          sx={{
            width: 34,
            height: 34,
            borderRadius: '8px',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            userSelect: 'none',
            background: gradients.brand,
            boxShadow: `0 6px 18px ${alpha(colors.red, 0.35)}`,
            animation: punching ? 'punch .5s ease' : 'none',
            transition: 'transform .15s ease',
            '&:hover': { transform: 'scale(1.06)' },
          }}
        >
          <img src="/icons8-boxing-64.png" alt="" style={{ width: 22, height: 22, filter: 'brightness(0) invert(1)' }} />
        </Box>
        <Typography sx={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.02em' }}>MMA Math</Typography>
        <Chip
          label="AI"
          size="small"
          sx={{ height: 20, fontSize: 11, fontWeight: 700, bgcolor: alpha(colors.red, 0.15), color: colors.red, border: `1px solid ${alpha(colors.red, 0.3)}` }}
        />
        <Box sx={{ flex: 1 }} />
        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 0.5, alignItems: 'center' }}>
          <Button href="#predict" color="inherit" startIcon={<BoltRoundedIcon />} sx={{ color: colors.textMuted, '&:hover': { color: colors.text } }}>
            Predict
          </Button>
          <Button href="#events" color="inherit" startIcon={<CalendarMonthRoundedIcon />} sx={{ color: colors.textMuted, '&:hover': { color: colors.text } }}>
            Events
          </Button>
          <Box sx={{ width: '1px', height: 20, bgcolor: colors.border, mx: 1 }} />
        </Box>
        <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} arrow>
          <IconButton
            onClick={toggle}
            size="small"
            aria-label="Toggle color mode"
            sx={{ color: colors.textMuted, border: `1px solid ${colors.border}`, '&:hover': { color: colors.text, borderColor: colors.borderStrong } }}
          >
            {mode === 'dark' ? <LightModeRoundedIcon fontSize="small" /> : <DarkModeRoundedIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
        <Tooltip title="View source on GitHub" arrow>
          <IconButton
            component="a"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            size="small"
            aria-label="GitHub repository"
            sx={{ color: colors.textMuted, border: `1px solid ${colors.border}`, '&:hover': { color: colors.text, borderColor: colors.borderStrong } }}
          >
            <GitHubIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Container>
    </Box>
  );
}

function Disclaimer() {
  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState(false);

  return (
    <Collapse in={open}>
      <Box
        sx={{
          display: 'flex',
          gap: 1.5,
          alignItems: 'flex-start',
          p: 2,
          mb: 3,
          borderRadius: '10px',
          border: `1px solid ${alpha(colors.gold, 0.25)}`,
          bgcolor: alpha(colors.gold, 0.06),
        }}
      >
        <InfoOutlinedIcon sx={{ color: colors.gold, fontSize: 20, mt: '1px' }} />
        <Box sx={{ flex: 1, fontSize: 14, color: colors.textMuted, lineHeight: 1.6 }}>
          <Box component="span" sx={{ color: colors.text, fontWeight: 600 }}>
            Experimental project.
          </Box>{' '}
          Predictions aren't guaranteed to be accurate and shouldn't be used for betting or gambling.{' '}
          {!expanded && (
            <Box
              component="button"
              onClick={() => setExpanded(true)}
              sx={{ background: 'none', border: 0, p: 0, color: colors.gold, cursor: 'pointer', font: 'inherit', fontWeight: 600 }}
            >
              Learn more
            </Box>
          )}
          <Collapse in={expanded}>
            <Box sx={{ mt: 1 }}>
              Predictions are made by a Random Forest Classifier trained on collected fight data. The model takes into account
              features such as fighter age, height, reach, win/loss ratio, and other fighter statistics, which may not be up to
              date. The model is not perfect and may not always predict the correct winner.
            </Box>
          </Collapse>
        </Box>
        <IconButton size="small" aria-label="Dismiss" onClick={() => setOpen(false)} sx={{ color: colors.textFaint, mt: -0.5 }}>
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>
    </Collapse>
  );
}

function Hero() {
  return (
    <Box sx={{ textAlign: 'center', pt: { xs: 6, md: 10 }, pb: { xs: 4, md: 6 } }}>
      <Chip
        icon={<BoltRoundedIcon sx={{ fontSize: 16 }} />}
        label="Powered by machine learning"
        size="small"
        sx={{
          mb: 3,
          bgcolor: colors.fill2,
          border: `1px solid ${colors.border}`,
          color: colors.textMuted,
          fontWeight: 500,
          '& .MuiChip-icon': { color: colors.red },
        }}
      />
      <Typography variant="h1" sx={{ fontSize: { xs: 40, sm: 56, md: 72 }, lineHeight: 1.02 }}>
        Who wins the{' '}
        <Box
          component="span"
          className="hero-accent"
          sx={{ backgroundImage: gradients.text, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', pr: '0.08em' }}
        >
          fight?
        </Box>
      </Typography>
      <Typography sx={{ color: colors.textMuted, fontSize: { xs: 16, md: 18 }, maxWidth: 560, mx: 'auto', mt: 2.5, lineHeight: 1.6 }}>
        Pick any two fighters, compare their numbers side by side, and let the model call the outcome.
      </Typography>
    </Box>
  );
}

// Confetti needs a contrasting "spark" color per mode.
const spark = () => (document.documentElement.dataset.theme === 'light' ? '#18181b' : '#ffffff');

function App() {
  const [toast, setToast] = useState(null);
  const champ = useRef(false);

  // Konami code toggles Championship mode.
  const toggleChamp = useCallback(() => {
    champ.current = !champ.current;
    document.body.classList.toggle('champ', champ.current);
    if (champ.current) {
      launchConfetti({ colors: ['#f5b942', '#fde68a', spark(), '#ef4444'] });
      setToast('Championship mode unlocked. And new… 🏆');
    } else {
      setToast('Championship mode off. Back to the undercard.');
    }
  }, []);
  useKonami(toggleChamp);
  useAwayTitle('🥊 Come back and fight!');

  const secretPunch = useCallback(() => {
    launchConfetti({ colors: ['#ef4444', spark(), '#fca5a5'], count: 90, duration: 1800 });
    setToast('Five taps on the glove. Knockout! 🥊');
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header onSecretPunch={secretPunch} />
      <Container maxWidth="lg" component="main" sx={{ flex: 1 }}>
        <Hero />
        <Box sx={{ maxWidth: 980, mx: 'auto' }}>
          <Disclaimer />
          <PredictionCard />
          <Box sx={{ mt: { xs: 8, md: 10 }, mb: 10 }}>
            <NextFightCard />
          </Box>
        </Box>
      </Container>
      <Box component="footer" sx={{ borderTop: `1px solid ${colors.border}`, py: 3 }}>
        <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
          <Typography sx={{ color: colors.textFaint, fontSize: 13 }}>
            © {new Date().getFullYear()} MMA Math · Built with React &amp; scikit-learn
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography sx={{ color: colors.textFaint, fontSize: 13 }}>For entertainment purposes only.</Typography>
            <IconButton component="a" href={REPO_URL} target="_blank" rel="noreferrer" size="small" aria-label="GitHub repository" sx={{ color: colors.textFaint, '&:hover': { color: colors.text } }}>
              <GitHubIcon fontSize="small" />
            </IconButton>
          </Box>
        </Container>
      </Box>

      <Snackbar
        open={!!toast}
        autoHideDuration={3500}
        onClose={() => setToast(null)}
        message={toast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        ContentProps={{
          sx: { bgcolor: colors.surfaceRaised, color: colors.text, border: `1px solid ${colors.borderStrong}`, fontWeight: 600, borderRadius: '10px' },
        }}
      />
    </Box>
  );
}

export default App;
