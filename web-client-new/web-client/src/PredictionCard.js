import React, { useMemo, useState } from 'react';
import {
  Alert,
  Autocomplete,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Collapse,
  IconButton,
  Paper,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { colors, gradients } from './theme';
import { fighters, statRows, initials } from './fighters';
import { PREDICT_API } from './config';

const panelSx = {
  border: `1px solid ${colors.border}`,
  borderRadius: 4,
  backgroundColor: alpha(colors.surface, 0.7),
  backdropFilter: 'blur(12px)',
};

function FighterSlot({ corner, color, value, onChange, exclude }) {
  const options = useMemo(() => fighters.filter((f) => f.name !== exclude), [exclude]);

  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 0,
        p: { xs: 2.5, md: 3 },
        borderRadius: 3,
        border: `1px solid ${value ? alpha(color, 0.35) : colors.border}`,
        background: value
          ? `linear-gradient(180deg, ${alpha(color, 0.12)} 0%, ${alpha(color, 0.02)} 100%)`
          : 'rgba(255,255,255,0.02)',
        transition: 'all .25s ease',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color, boxShadow: `0 0 12px ${color}` }} />
        <Typography variant="overline" sx={{ color: colors.textMuted, lineHeight: 1 }}>
          {corner} corner
        </Typography>
      </Box>

      <Autocomplete
        options={options}
        value={value}
        onChange={(e, v) => onChange(v)}
        getOptionLabel={(o) => o.name}
        isOptionEqualToValue={(a, b) => a.name === b.name}
        renderOption={(props, o) => (
          <li {...props} key={o.name}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', gap: 2 }}>
              <span>{o.name}</span>
              <Typography component="span" sx={{ color: colors.textFaint, fontSize: 13 }}>
                {o.record}
              </Typography>
            </Box>
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder="Search fighters…"
            InputProps={{
              ...params.InputProps,
              startAdornment: <SearchRoundedIcon sx={{ color: colors.textFaint, ml: 0.5, mr: -0.5 }} />,
            }}
          />
        )}
      />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 3, minHeight: 64 }}>
        <Avatar
          sx={{
            width: 56,
            height: 56,
            fontWeight: 700,
            fontSize: 18,
            bgcolor: value ? alpha(color, 0.18) : 'rgba(255,255,255,0.04)',
            color: value ? color : colors.textFaint,
            border: `1px solid ${value ? alpha(color, 0.4) : colors.border}`,
          }}
        >
          {value ? initials(value.name) : '?'}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h6" noWrap sx={{ color: value ? colors.text : colors.textFaint }}>
            {value ? value.name : 'Select a fighter'}
          </Typography>
          <Typography sx={{ color: colors.textMuted, fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>
            {value ? `Record ${value.record || '—'}` : 'Choose from 3,800+ fighters'}
          </Typography>
        </Box>
      </Box>

      {value && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }, gap: 1, mt: 2.5 }}>
          {[
            ['Height', value.height],
            ['Weight', value.weight],
            ['Reach', value.reach],
            ['Stance', value.stance],
          ].map(([k, v]) => (
            <Box key={k} sx={{ p: 1.25, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.03)', border: `1px solid ${colors.border}` }}>
              <Typography sx={{ fontSize: 11, color: colors.textFaint, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {k}
              </Typography>
              <Typography noWrap sx={{ fontSize: 14, fontWeight: 600 }}>
                {v || '—'}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

function StatBar({ value, max, color, align }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <Box sx={{ flex: 1, height: 6, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: align, overflow: 'hidden' }}>
      <Box sx={{ width: `${pct}%`, bgcolor: color, borderRadius: 3, transition: 'width .6s cubic-bezier(.2,.8,.2,1)' }} />
    </Box>
  );
}

function TaleOfTheTape({ a, b }) {
  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="overline" sx={{ color: colors.textMuted, display: 'block', textAlign: 'center', mb: 2 }}>
        Tale of the tape
      </Typography>
      <Box sx={{ display: 'grid', gap: 1.75 }}>
        {statRows.map((row) => {
          const va = a.stats[row.key];
          const vb = b.stats[row.key];
          const aWins = row.lowerIsBetter ? va < vb : va > vb;
          const bWins = row.lowerIsBetter ? vb < va : vb > va;
          const fmt = (v) => `${row.unit === '%' ? Math.round(v) : v.toFixed(2)}${row.unit}`;
          return (
            <Box key={row.key}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 0.75, fontVariantNumeric: 'tabular-nums' }}>
                <Typography sx={{ fontSize: 14, fontWeight: aWins ? 700 : 500, color: aWins ? colors.text : colors.textMuted, width: 64 }}>
                  {fmt(va)}
                </Typography>
                <Typography sx={{ fontSize: 12, color: colors.textFaint, textAlign: 'center' }}>{row.label}</Typography>
                <Typography sx={{ fontSize: 14, fontWeight: bWins ? 700 : 500, color: bWins ? colors.text : colors.textMuted, width: 64, textAlign: 'right' }}>
                  {fmt(vb)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <StatBar value={va} max={row.max} color={aWins ? colors.red : alpha(colors.red, 0.35)} align="flex-end" />
                <StatBar value={vb} max={row.max} color={bWins ? colors.blue : alpha(colors.blue, 0.35)} align="flex-start" />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

function ResultPanel({ result, a, onClose }) {
  const confidence = Math.max(0, Math.min(100, parseFloat(result.confidence) || 0));
  const isRed = a && result.winner === a.name;
  const accent = isRed ? colors.red : colors.blue;

  return (
    <Box
      sx={{
        position: 'relative',
        mt: 3,
        p: { xs: 3, md: 4 },
        borderRadius: 3,
        border: `1px solid ${alpha(colors.gold, 0.3)}`,
        background: `radial-gradient(600px 200px at 50% 0%, ${alpha(colors.gold, 0.12)}, transparent 70%), ${colors.surfaceRaised}`,
        textAlign: 'center',
        animation: 'rise .45s cubic-bezier(.2,.8,.2,1)',
      }}
    >
      <IconButton size="small" onClick={onClose} sx={{ position: 'absolute', top: 12, right: 12, color: colors.textFaint }} aria-label="Close result">
        <CloseRoundedIcon fontSize="small" />
      </IconButton>
      <Box
        sx={{
          width: 52,
          height: 52,
          mx: 'auto',
          mb: 1.5,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          bgcolor: alpha(colors.gold, 0.14),
          border: `1px solid ${alpha(colors.gold, 0.35)}`,
        }}
      >
        <EmojiEventsRoundedIcon sx={{ color: colors.gold }} />
      </Box>
      <Typography variant="overline" sx={{ color: colors.gold }}>
        Predicted winner
      </Typography>
      <Typography variant="h3" sx={{ fontSize: { xs: 28, md: 40 }, mt: 0.5 }}>
        {result.winner}
      </Typography>

      <Box sx={{ maxWidth: 420, mx: 'auto', mt: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography sx={{ fontSize: 13, color: colors.textMuted }}>Model confidence</Typography>
          <Typography sx={{ fontSize: 13, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{confidence}%</Typography>
        </Box>
        <Box sx={{ height: 8, borderRadius: 4, bgcolor: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <Box
            sx={{
              height: '100%',
              width: `${confidence}%`,
              borderRadius: 4,
              background: `linear-gradient(90deg, ${alpha(accent, 0.6)}, ${accent})`,
              transition: 'width .8s cubic-bezier(.2,.8,.2,1)',
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

function PredictionCard() {
  const [fighterOne, setFighterOne] = useState(null);
  const [fighterTwo, setFighterTwo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const ready = fighterOne && fighterTwo;

  const handlePredict = async () => {
    if (!ready) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(
        `${PREDICT_API}/predict_winner/${encodeURIComponent(fighterOne.name)}/${encodeURIComponent(fighterTwo.name)}`
      );
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError("Couldn't reach the prediction server. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  const swap = () => {
    setFighterOne(fighterTwo);
    setFighterTwo(fighterOne);
  };

  const setOne = (v) => { setFighterOne(v); setResult(null); };
  const setTwo = (v) => { setFighterTwo(v); setResult(null); };

  return (
    <Paper id="predict" elevation={0} sx={{ ...panelSx, p: { xs: 2, sm: 3, md: 4 } }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'stretch', gap: { xs: 1.5, md: 2 } }}>
        <FighterSlot corner="Red" color={colors.red} value={fighterOne} onChange={setOne} exclude={fighterTwo?.name} />

        <Box sx={{ display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <Typography
            sx={{
              fontWeight: 900,
              fontSize: 20,
              fontStyle: 'italic',
              letterSpacing: '-0.02em',
              background: gradients.text,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            VS
          </Typography>
          <Tooltip title="Swap corners" arrow>
            <span>
              <IconButton
                onClick={swap}
                disabled={!fighterOne && !fighterTwo}
                size="small"
                sx={{ border: `1px solid ${colors.border}`, color: colors.textMuted, transform: { xs: 'rotate(90deg)', md: 'none' } }}
              >
                <SwapHorizRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        </Box>

        <FighterSlot corner="Blue" color={colors.blue} value={fighterTwo} onChange={setTwo} exclude={fighterOne?.name} />
      </Box>

      <Button
        fullWidth
        size="large"
        variant="contained"
        disableElevation
        disabled={!ready || loading}
        onClick={handlePredict}
        startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <AutoAwesomeRoundedIcon />}
        sx={{
          mt: 3,
          py: 1.75,
          fontSize: 16,
          background: gradients.brand,
          boxShadow: ready ? `0 10px 30px ${alpha(colors.red, 0.3)}` : 'none',
          transition: 'transform .15s ease, box-shadow .2s ease',
          '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 14px 36px ${alpha(colors.red, 0.4)}` },
          '&.Mui-disabled': { background: 'rgba(255,255,255,0.06)', color: colors.textFaint },
        }}
      >
        {loading ? 'Running the numbers…' : ready ? 'Predict the winner' : 'Select two fighters to predict'}
      </Button>

      <Collapse in={!!error}>
        <Alert severity="error" variant="outlined" onClose={() => setError('')} sx={{ mt: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      </Collapse>

      {result && <ResultPanel result={result} a={fighterOne} onClose={() => setResult(null)} />}

      {ready && <TaleOfTheTape a={fighterOne} b={fighterTwo} />}
    </Paper>
  );
}

export default PredictionCard;
