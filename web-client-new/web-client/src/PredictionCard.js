import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Autocomplete,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Collapse,
  IconButton,
  Paper,
  Snackbar,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CasinoRoundedIcon from '@mui/icons-material/CasinoRounded';
import HeightRoundedIcon from '@mui/icons-material/HeightRounded';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import StraightenRoundedIcon from '@mui/icons-material/StraightenRounded';
import AccessibilityNewRoundedIcon from '@mui/icons-material/AccessibilityNewRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import MilitaryTechRoundedIcon from '@mui/icons-material/MilitaryTechRounded';
import SportsMmaRoundedIcon from '@mui/icons-material/SportsMmaRounded';
import SportsKabaddiRoundedIcon from '@mui/icons-material/SportsKabaddiRounded';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import BalanceRoundedIcon from '@mui/icons-material/BalanceRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import { alpha, colors, gradients } from './theme';
import { fighters, statRows, statGroups, fighterTags, isUndefeated, randomMatchup, initials } from './fighters';
import { PREDICT_API } from './config';
import { useCountUp, useHotkey } from './easterEggs';

const panelSx = {
  border: `1px solid ${colors.border}`,
  borderRadius: '14px',
  backgroundColor: alpha(colors.surface, 0.7),
  backdropFilter: 'blur(12px)',
};

const TAG_ICONS = {
  shield: ShieldRoundedIcon,
  medal: MilitaryTechRoundedIcon,
  strike: SportsMmaRoundedIcon,
  grapple: SportsKabaddiRoundedIcon,
  sub: LinkRoundedIcon,
  defense: SecurityRoundedIcon,
};

const GROUP_ICONS = { striking: SportsMmaRoundedIcon, grappling: SportsKabaddiRoundedIcon };

const MEASURES = [
  ['Height', 'height', HeightRoundedIcon],
  ['Weight', 'weight', FitnessCenterRoundedIcon],
  ['Reach', 'reach', StraightenRoundedIcon],
  ['Stance', 'stance', AccessibilityNewRoundedIcon],
];

function TagChip({ tag, color }) {
  const Icon = TAG_ICONS[tag.icon];
  const tone = tag.tone === 'gold' ? colors.gold : color;
  return (
    <Chip
      size="small"
      icon={<Icon sx={{ fontSize: '14px !important' }} />}
      label={tag.label}
      sx={{
        height: 22,
        fontSize: 11,
        fontWeight: 600,
        color: tone,
        bgcolor: alpha(tone, 0.1),
        border: `1px solid ${alpha(tone, 0.25)}`,
        '& .MuiChip-icon': { color: tone, ml: '6px' },
      }}
    />
  );
}

function FighterSlot({ corner, color, value, onChange, exclude, inputRef, hotkey }) {
  const options = useMemo(() => fighters.filter((f) => f.name !== exclude), [exclude]);
  const tags = value ? fighterTags(value) : [];

  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 0,
        p: { xs: 2.5, md: 3 },
        borderRadius: '10px',
        border: `1px solid ${value ? alpha(color, 0.35) : colors.border}`,
        background: value
          ? `linear-gradient(180deg, ${alpha(color, 0.12)} 0%, ${alpha(color, 0.02)} 100%)`
          : colors.fill1,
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
              <Typography component="span" sx={{ color: colors.textFaint, fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>
                {o.record}
              </Typography>
            </Box>
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            inputRef={inputRef}
            placeholder="Search fighters…"
            InputProps={{
              ...params.InputProps,
              startAdornment: <SearchRoundedIcon sx={{ color: colors.textFaint, ml: 0.5, mr: -0.5 }} />,
              endAdornment: (
                <>
                  {hotkey && !value && (
                    <Box
                      component="kbd"
                      sx={{
                        display: { xs: 'none', md: 'inline-block' },
                        px: 0.75,
                        py: 0.1,
                        mr: 0.5,
                        borderRadius: '4px',
                        fontSize: 11,
                        fontFamily: 'inherit',
                        color: colors.textFaint,
                        border: `1px solid ${colors.border}`,
                        bgcolor: colors.fill2,
                      }}
                    >
                      {hotkey}
                    </Box>
                  )}
                  {params.InputProps.endAdornment}
                </>
              ),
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
            bgcolor: value ? alpha(color, 0.18) : colors.fill2,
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

      {tags.length > 0 && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1.5 }}>
          {tags.map((t) => (
            <TagChip key={t.label} tag={t} color={color} />
          ))}
        </Box>
      )}

      {value && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }, gap: 1, mt: 2.5 }}>
          {MEASURES.map(([label, key, Icon]) => (
            <Box key={key} sx={{ p: 1.25, borderRadius: '6px', bgcolor: colors.fill2, border: `1px solid ${colors.border}` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.25 }}>
                <Icon sx={{ fontSize: 13, color: alpha(color, 0.8) }} />
                <Typography sx={{ fontSize: 11, color: colors.textFaint, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {label}
                </Typography>
              </Box>
              <Typography noWrap sx={{ fontSize: 14, fontWeight: 600 }}>
                {value[key] || '—'}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

function VsBadge({ ready, canSwap, onSwap }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: 'center', justifyContent: 'center', gap: 1.25 }}>
      <Box
        aria-hidden
        sx={{
          width: 46,
          height: 46,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          background: gradients.brand,
          color: '#fff',
          fontWeight: 900,
          fontStyle: 'italic',
          fontSize: 15,
          letterSpacing: '-0.02em',
          lineHeight: 1,
          paddingRight: '2px',
          border: `2px solid ${alpha('#fff', 0.12)}`,
          boxShadow: `0 8px 24px ${alpha(colors.red, 0.35)}`,
          animation: ready ? 'pulseRing 1.8s ease-out infinite' : 'none',
          transition: 'transform .6s cubic-bezier(.2,.8,.2,1)',
          '&:hover': { transform: 'rotate(360deg)' },
        }}
      >
        VS
      </Box>
      <Tooltip title="Swap corners" arrow>
        <span>
          <IconButton
            onClick={onSwap}
            disabled={!canSwap}
            size="small"
            aria-label="Swap corners"
            sx={{ border: `1px solid ${colors.border}`, color: colors.textMuted, transform: { xs: 'rotate(90deg)', md: 'none' } }}
          >
            <SwapHorizRoundedIcon fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>
    </Box>
  );
}

function StatBar({ value, max, color, align }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <Box sx={{ flex: 1, height: 6, borderRadius: '3px', bgcolor: colors.fill3, display: 'flex', justifyContent: align, overflow: 'hidden' }}>
      <Box sx={{ width: `${pct}%`, bgcolor: color, borderRadius: '3px', transition: 'width .6s cubic-bezier(.2,.8,.2,1)' }} />
    </Box>
  );
}

function TaleOfTheTape({ a, b }) {
  const wins = { a: 0, b: 0 };
  const rows = statRows.map((row) => {
    const va = a.stats[row.key];
    const vb = b.stats[row.key];
    const aWins = row.lowerIsBetter ? va < vb : va > vb;
    const bWins = row.lowerIsBetter ? vb < va : vb > va;
    if (aWins) wins.a += 1;
    if (bWins) wins.b += 1;
    return { ...row, va, vb, aWins, bWins };
  });
  const lead =
    wins.a === wins.b
      ? { text: `Dead even, ${wins.a}–${wins.b}`, color: colors.textMuted }
      : wins.a > wins.b
      ? { text: `Red leads ${wins.a}–${wins.b}`, color: colors.red }
      : { text: `Blue leads ${wins.b}–${wins.a}`, color: colors.blue };

  return (
    <Box sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 2.5, flexWrap: 'wrap' }}>
        <Typography variant="overline" sx={{ color: colors.textMuted }}>
          Tale of the tape
        </Typography>
        <Chip
          size="small"
          label={lead.text}
          sx={{ height: 22, fontSize: 11, fontWeight: 700, color: lead.color, bgcolor: alpha(lead.color, 0.1), border: `1px solid ${alpha(lead.color, 0.25)}` }}
        />
      </Box>

      {statGroups.map((group) => {
        const Icon = GROUP_ICONS[group.id];
        return (
          <Box key={group.id} sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5, color: colors.textFaint }}>
              <Icon sx={{ fontSize: 16 }} />
              <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{group.label}</Typography>
              <Box sx={{ flex: 1, height: 1, bgcolor: colors.border, ml: 1 }} />
            </Box>
            <Box sx={{ display: 'grid', gap: 1.75 }}>
              {rows
                .filter((r) => r.group === group.id)
                .map((row) => {
                  const fmt = (v) => `${row.unit === '%' ? Math.round(v) : v.toFixed(2)}${row.unit}`;
                  return (
                    <Box key={row.key}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 0.75, fontVariantNumeric: 'tabular-nums' }}>
                        <Typography sx={{ fontSize: 14, fontWeight: row.aWins ? 700 : 500, color: row.aWins ? colors.text : colors.textMuted, width: 64 }}>
                          {fmt(row.va)}
                        </Typography>
                        <Typography sx={{ fontSize: 12, color: colors.textFaint, textAlign: 'center' }}>{row.label}</Typography>
                        <Typography sx={{ fontSize: 14, fontWeight: row.bWins ? 700 : 500, color: row.bWins ? colors.text : colors.textMuted, width: 64, textAlign: 'right' }}>
                          {fmt(row.vb)}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <StatBar value={row.va} max={row.max} color={row.aWins ? colors.red : alpha(colors.red, 0.35)} align="flex-end" />
                        <StatBar value={row.vb} max={row.max} color={row.bWins ? colors.blue : alpha(colors.blue, 0.35)} align="flex-start" />
                      </Box>
                    </Box>
                  );
                })}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

const confidenceTier = (c, accent) => {
  if (c >= 75) return { label: 'Heavy favorite', Icon: LockRoundedIcon, color: colors.gold };
  if (c >= 60) return { label: 'Clear edge', Icon: TrendingUpRoundedIcon, color: accent };
  return { label: 'Coin flip', Icon: BalanceRoundedIcon, color: colors.textMuted };
};

const tagline = (c, a, b) => {
  if (a && b && isUndefeated(a) && isUndefeated(b)) return 'Unstoppable force, meet immovable object.';
  if (c >= 90) return "The model isn't even sweating.";
  if (c < 52) return 'The model basically shrugged.';
  return null;
};

function ResultPanel({ result, a, b, onClose, onCopy }) {
  const confidence = Math.max(0, Math.min(100, parseFloat(result.confidence) || 0));
  const shown = useCountUp(confidence);
  const isRed = a && result.winner === a.name;
  const accent = isRed ? colors.red : colors.blue;
  const redPct = isRed ? confidence : 100 - confidence;
  const bluePct = 100 - redPct;
  const tier = confidenceTier(confidence, accent);
  const line = tagline(confidence, a, b);

  return (
    <Box
      sx={{
        position: 'relative',
        mt: 3,
        p: { xs: 3, md: 4 },
        borderRadius: '10px',
        border: `1px solid ${alpha(colors.gold, 0.3)}`,
        background: `radial-gradient(600px 200px at 50% 0%, ${alpha(colors.gold, 0.12)}, transparent 70%), ${colors.surfaceRaised}`,
        textAlign: 'center',
        animation: 'rise .45s cubic-bezier(.2,.8,.2,1)',
      }}
    >
      <Box sx={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 0.5 }}>
        <Tooltip title="Copy result" arrow>
          <IconButton size="small" onClick={onCopy} sx={{ color: colors.textFaint }} aria-label="Copy result">
            <ContentCopyRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <IconButton size="small" onClick={onClose} sx={{ color: colors.textFaint }} aria-label="Close result">
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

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

      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1.5, mt: 2, flexWrap: 'wrap' }}>
        <Chip
          icon={<tier.Icon sx={{ fontSize: '16px !important' }} />}
          label={tier.label}
          size="small"
          sx={{ fontWeight: 700, color: tier.color, bgcolor: alpha(tier.color, 0.12), border: `1px solid ${alpha(tier.color, 0.3)}`, '& .MuiChip-icon': { color: tier.color } }}
        />
        <Typography sx={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums', color: accent }}>
          {shown.toFixed(1)}%
        </Typography>
      </Box>
      {line && (
        <Typography sx={{ color: colors.textFaint, fontSize: 13, fontStyle: 'italic', mt: 0.5 }}>
          {line}
        </Typography>
      )}

      <Box sx={{ maxWidth: 520, mx: 'auto', mt: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, fontVariantNumeric: 'tabular-nums' }}>
          <Typography noWrap sx={{ fontSize: 13, fontWeight: isRed ? 700 : 500, color: isRed ? colors.text : colors.textMuted, maxWidth: '45%' }}>
            {a?.name} · {redPct.toFixed(1)}%
          </Typography>
          <Typography noWrap sx={{ fontSize: 13, fontWeight: !isRed ? 700 : 500, color: !isRed ? colors.text : colors.textMuted, maxWidth: '45%' }}>
            {bluePct.toFixed(1)}% · {b?.name}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', height: 10, borderRadius: '5px', overflow: 'hidden', gap: '3px', bgcolor: colors.fill3 }}>
          <Box sx={{ width: `${redPct}%`, background: `linear-gradient(90deg, ${alpha(colors.red, 0.7)}, ${colors.red})`, transition: 'width .8s cubic-bezier(.2,.8,.2,1)' }} />
          <Box sx={{ flex: 1, background: `linear-gradient(90deg, ${colors.blue}, ${alpha(colors.blue, 0.7)})` }} />
        </Box>
      </Box>
    </Box>
  );
}

function FightFlash({ onDone }) {
  return (
    <Box
      aria-hidden
      onAnimationEnd={onDone}
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 5,
        display: 'grid',
        placeItems: 'center',
        pointerEvents: 'none',
        borderRadius: 'inherit',
        background: `radial-gradient(circle at 50% 50%, ${alpha(colors.bg, 0.85)}, ${alpha(colors.bg, 0.55)} 60%, transparent)`,
        animation: 'fightFlash .9s cubic-bezier(.2,.8,.2,1) forwards',
      }}
    >
      <Typography
        sx={{
          fontSize: { xs: 56, md: 96 },
          fontWeight: 900,
          fontStyle: 'italic',
          letterSpacing: '-0.04em',
          backgroundImage: gradients.text,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          px: 2,
          filter: `drop-shadow(0 0 30px ${alpha(colors.red, 0.6)})`,
        }}
      >
        FIGHT!
      </Typography>
    </Box>
  );
}

function PredictionCard() {
  const [fighterOne, setFighterOne] = useState(null);
  const [fighterTwo, setFighterTwo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [flash, setFlash] = useState(false);
  const [toast, setToast] = useState(null);
  const redInputRef = useRef(null);

  const ready = fighterOne && fighterTwo;

  useHotkey('/', useCallback(() => redInputRef.current?.focus(), []));

  const handlePredict = async () => {
    if (!ready) return;
    setLoading(true);
    setError('');
    setResult(null);
    setFlash(true);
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

  const surprise = () => {
    const [a, b] = randomMatchup();
    setFighterOne(a);
    setFighterTwo(b);
    setResult(null);
    setError('');
  };

  const copyResult = async () => {
    const loser = result.winner === fighterOne?.name ? fighterTwo?.name : fighterOne?.name;
    const text = `MMA Math predicts ${result.winner} over ${loser} (${parseFloat(result.confidence).toFixed(1)}% confidence) — ${window.location.origin}`;
    try {
      await navigator.clipboard.writeText(text);
      setToast('Result copied to clipboard');
    } catch {
      setToast("Couldn't access the clipboard");
    }
  };

  const setOne = (v) => { setFighterOne(v); setResult(null); };
  const setTwo = (v) => { setFighterTwo(v); setResult(null); };

  return (
    <Paper id="predict" elevation={0} sx={{ ...panelSx, position: 'relative', p: { xs: 2, sm: 3, md: 4 } }}>
      {flash && <FightFlash onDone={() => setFlash(false)} />}

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'stretch', gap: { xs: 1.5, md: 2 } }}>
        <FighterSlot corner="Red" color={colors.red} value={fighterOne} onChange={setOne} exclude={fighterTwo?.name} inputRef={redInputRef} hotkey="/" />
        <VsBadge ready={!!ready} canSwap={!!(fighterOne || fighterTwo)} onSwap={swap} />
        <FighterSlot corner="Blue" color={colors.blue} value={fighterTwo} onChange={setTwo} exclude={fighterOne?.name} />
      </Box>

      <Box sx={{ display: 'flex', gap: 1.5, mt: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
        <Button
          fullWidth
          size="large"
          variant="contained"
          disableElevation
          disabled={!ready || loading}
          onClick={handlePredict}
          startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <AutoAwesomeRoundedIcon />}
          sx={{
            py: 1.75,
            fontSize: 16,
            background: gradients.brand,
            boxShadow: ready ? `0 10px 30px ${alpha(colors.red, 0.3)}` : 'none',
            transition: 'transform .15s ease, box-shadow .2s ease',
            '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 14px 36px ${alpha(colors.red, 0.4)}` },
            '&.Mui-disabled': { background: colors.fill3, color: colors.textFaint },
          }}
        >
          {loading ? 'Running the numbers…' : ready ? 'Predict the winner' : 'Select two fighters to predict'}
        </Button>
        <Tooltip title="Random matchup in the same weight" arrow>
          <Button
            size="large"
            variant="outlined"
            color="inherit"
            onClick={surprise}
            disabled={loading}
            startIcon={<CasinoRoundedIcon />}
            sx={{
              py: 1.75,
              px: 3,
              whiteSpace: 'nowrap',
              color: colors.textMuted,
              borderColor: colors.border,
              '&:hover': { color: colors.text, borderColor: colors.borderStrong, bgcolor: colors.fill2 },
            }}
          >
            Surprise me
          </Button>
        </Tooltip>
      </Box>

      <Collapse in={!!error}>
        <Alert severity="error" variant="outlined" onClose={() => setError('')} sx={{ mt: 2, borderRadius: '8px' }}>
          {error}
        </Alert>
      </Collapse>

      {result && <ResultPanel result={result} a={fighterOne} b={fighterTwo} onClose={() => setResult(null)} onCopy={copyResult} />}

      {ready && <TaleOfTheTape a={fighterOne} b={fighterTwo} />}

      <Snackbar
        open={!!toast}
        autoHideDuration={2500}
        onClose={() => setToast(null)}
        message={toast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        ContentProps={{ sx: { bgcolor: colors.surfaceRaised, color: colors.text, border: `1px solid ${colors.borderStrong}`, fontWeight: 600, borderRadius: '10px' } }}
      />
    </Paper>
  );
}

export default PredictionCard;
