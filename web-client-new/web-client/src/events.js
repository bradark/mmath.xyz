// Hardcoded upcoming-event schedule. Add or edit entries here; the Events section
// shows them in date order and hides each one automatically after its date has passed.
export const EVENTS = [
  { fight_title: 'UFC 334: Gane vs. Hokit', fight_location: 'Madison Square Garden, New York, NY, United States', fight_date: 'November 14, 2026' },
  { fight_title: 'UFC Fight Night: Prochazka vs. Stirling', fight_location: 'ABHA Arena, Doha, Qatar', fight_date: 'November 21, 2026' },
  { fight_title: 'UFC 335: Oliveira vs. Lopes', fight_location: 'T-Mobile Arena, Las Vegas, NV, United States', fight_date: 'December 12, 2026' },
  { fight_title: 'UFC Fight Night: TBD vs. TBD', fight_location: 'American Airlines Center, Dallas, TX, United States', fight_date: 'January 16, 2027' },
  { fight_title: 'UFC 336: Van vs. Kape', fight_location: 'Scotiabank Arena, Toronto, ON, Canada', fight_date: 'January 30, 2027' },
  { fight_title: 'UFC Fight Night: Salkilld vs. Saint Denis', fight_location: 'Afterpay Arena, Sydney Olympic Park, NSW, Australia', fight_date: 'February 6, 2027' },
];

export const upcomingEvents = () => {
  const today = new Date().setHours(0, 0, 0, 0);
  return EVENTS.filter((e) => new Date(e.fight_date) >= today).sort((a, b) => new Date(a.fight_date) - new Date(b.fight_date));
};
