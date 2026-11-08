import React, { useState } from 'react';
import { Box, Button, Chip, Collapse, Container, IconButton, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import PredictionCard from './PredictionCard';
import NextFightCard from './NextFightCard';
import { colors, gradients } from './theme';

function Header() {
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
          sx={{
            width: 34,
            height: 34,
            borderRadius: 2,
            display: 'grid',
            placeItems: 'center',
            background: gradients.brand,
            boxShadow: `0 6px 18px ${alpha(colors.red, 0.35)}`,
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
        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 0.5 }}>
          {[
            ['Predict', '#predict'],
            ['Events', '#events'],
          ].map(([label, href]) => (
            <Button key={href} href={href} color="inherit" sx={{ color: colors.textMuted, '&:hover': { color: colors.text } }}>
              {label}
            </Button>
          ))}
        </Box>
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
          borderRadius: 3,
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
        label="Powered by machine learning"
        size="small"
        sx={{ mb: 3, bgcolor: 'rgba(255,255,255,0.04)', border: `1px solid ${colors.border}`, color: colors.textMuted, fontWeight: 500 }}
      />
      <Typography variant="h1" sx={{ fontSize: { xs: 40, sm: 56, md: 72 }, lineHeight: 1.02 }}>
        Who wins the{' '}
        <Box component="span" sx={{ background: gradients.text, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          fight?
        </Box>
      </Typography>
      <Typography sx={{ color: colors.textMuted, fontSize: { xs: 16, md: 18 }, maxWidth: 560, mx: 'auto', mt: 2.5, lineHeight: 1.6 }}>
        Pick any two fighters, compare their numbers side by side, and let the model call the outcome.
      </Typography>
    </Box>
  );
}

function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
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
        <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
          <Typography sx={{ color: colors.textFaint, fontSize: 13 }}>© {new Date().getFullYear()} MMA Math</Typography>
          <Typography sx={{ color: colors.textFaint, fontSize: 13 }}>For entertainment purposes only.</Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default App;
