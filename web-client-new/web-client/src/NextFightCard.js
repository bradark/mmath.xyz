import React, { useCallback, useEffect, useState } from 'react';
import { Box, Button, Paper, Skeleton, Typography } from '@mui/material';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import EventBusyRoundedIcon from '@mui/icons-material/EventBusyRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import { alpha, colors } from './theme';
import { EVENTS_API } from './config';

function parseDate(str) {
  const d = new Date(str);
  if (!str || isNaN(d)) return null;
  return {
    month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
    day: d.getDate(),
    weekday: d.toLocaleString('en-US', { weekday: 'long' }),
    daysAway: Math.ceil((d - new Date().setHours(0, 0, 0, 0)) / 86400000),
  };
}

const cardSx = {
  p: 2.5,
  borderRadius: '10px',
  border: `1px solid ${colors.border}`,
  bgcolor: alpha(colors.surface, 0.7),
};

function EventCard({ fight, featured }) {
  const date = parseDate(fight.fight_date);
  return (
    <Paper
      elevation={0}
      sx={{
        ...cardSx,
        display: 'flex',
        gap: 2,
        alignItems: 'center',
        transition: 'border-color .2s ease, transform .2s ease',
        '&:hover': { borderColor: colors.borderStrong, transform: 'translateY(-2px)' },
        ...(featured && {
          borderColor: alpha(colors.red, 0.35),
          background: `linear-gradient(135deg, ${alpha(colors.red, 0.12)}, ${alpha(colors.surface, 0.7)} 60%)`,
        }),
      }}
    >
      <Box
        sx={{
          flexShrink: 0,
          width: 60,
          py: 1,
          borderRadius: '8px',
          textAlign: 'center',
          bgcolor: featured ? alpha(colors.red, 0.15) : colors.fill2,
          border: `1px solid ${featured ? alpha(colors.red, 0.3) : colors.border}`,
        }}
      >
        <Typography sx={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: featured ? colors.red : colors.textMuted }}>
          {date ? date.month : '—'}
        </Typography>
        <Typography sx={{ fontSize: 22, fontWeight: 800, lineHeight: 1.1 }}>{date ? date.day : '?'}</Typography>
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        {featured && (
          <Typography variant="overline" sx={{ color: colors.red, fontSize: 10, lineHeight: 1.6 }}>
            Next event{date && date.daysAway >= 0 ? ` · ${date.daysAway === 0 ? 'Today' : `in ${date.daysAway} day${date.daysAway === 1 ? '' : 's'}`}` : ''}
          </Typography>
        )}
        <Typography sx={{ fontWeight: 700, fontSize: 15, lineHeight: 1.35 }}>{fight.fight_title}</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5, color: colors.textMuted }}>
          <PlaceRoundedIcon sx={{ fontSize: 15 }} />
          <Typography noWrap sx={{ fontSize: 13 }}>
            {fight.fight_location || 'Location TBA'}
            {date ? ` · ${date.weekday}` : ''}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}

function NextFightCard() {
  const [fights, setFights] = useState([]);
  const [status, setStatus] = useState('loading');

  const load = useCallback(() => {
    setStatus('loading');
    fetch(`${EVENTS_API}/get_next_fights`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setFights((data.upcoming_fights || []).filter((f) => f.fight_title));
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  useEffect(load, [load]);

  return (
    <Box id="events" component="section">
      <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', mb: 2.5, gap: 2 }}>
        <Box>
          <Typography variant="overline" sx={{ color: colors.red }}>
            Schedule
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Box sx={{ width: 36, height: 36, borderRadius: '8px', display: 'grid', placeItems: 'center', bgcolor: alpha(colors.red, 0.12), border: `1px solid ${alpha(colors.red, 0.25)}` }}>
              <CalendarMonthRoundedIcon sx={{ color: colors.red, fontSize: 20 }} />
            </Box>
            <Typography variant="h4" sx={{ fontSize: { xs: 24, md: 30 } }}>
              Upcoming events
            </Typography>
          </Box>
        </Box>
        {status === 'ready' && fights.length > 0 && (
          <Typography sx={{ color: colors.textFaint, fontSize: 14 }}>{fights.length} scheduled</Typography>
        )}
      </Box>

      {status === 'loading' && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 1.5 }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Box key={i} sx={{ ...cardSx, display: 'flex', gap: 2, alignItems: 'center' }}>
              <Skeleton variant="rounded" width={60} height={58} />
              <Box sx={{ flex: 1 }}>
                <Skeleton width="70%" />
                <Skeleton width="40%" />
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {(status === 'error' || (status === 'ready' && fights.length === 0)) && (
        <Box sx={{ ...cardSx, py: 5, textAlign: 'center' }}>
          <EventBusyRoundedIcon sx={{ color: colors.textFaint, fontSize: 32, mb: 1 }} />
          <Typography sx={{ fontWeight: 600 }}>
            {status === 'error' ? "Couldn't load upcoming events" : 'No upcoming events found'}
          </Typography>
          <Typography sx={{ color: colors.textMuted, fontSize: 14, mt: 0.5, mb: 2 }}>
            {status === 'error' ? 'The events server may be offline.' : 'Check back soon.'}
          </Typography>
          <Button variant="outlined" color="inherit" size="small" startIcon={<RefreshRoundedIcon />} onClick={load} sx={{ borderColor: colors.border }}>
            Try again
          </Button>
        </Box>
      )}

      {status === 'ready' && fights.length > 0 && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 1.5 }}>
          {fights.map((fight, i) => (
            <Box key={`${fight.fight_title}-${i}`} sx={i === 0 ? { gridColumn: { md: '1 / -1' } } : undefined}>
              <EventCard fight={fight} featured={i === 0} />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default NextFightCard;
