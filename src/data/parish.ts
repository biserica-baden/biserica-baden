import type { FeastKey, NoteKey, ServiceKind } from './types';

const mapPlace =
  '!1m18!1m12!1m3!1d2695.9691128742124!2d8.252084077510897!3d47.49051507117945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47906b00609b4fa1:0xd5babf3ae73e4368!2zQmlzZXJpY2EgT3J0b2RveMSDIFJvbcOibsSDIEJhZGVuIEVsdmXIm2lh!5e0';

export const parish = {
  officialName: 'Biserica Ortodoxă Română Baden',
  venueLocalName: 'Katholische Kirche Turgi',
  street: 'Weichlenstrasse',
  postcode: '5300',
  town: 'Turgi',
  // From the Google Maps place below.
  latitude: 47.490515,
  longitude: 8.252084,
  telephone: '+41789097998',
  telephoneDisplay: '+41 78 909 79 98',
  email: 'biserica.baden@gmail.com',
  website: 'https://bisericabaden.ch/',
  source: 'https://sway.cloud.microsoft/X37U2Yn8EICzXBw4',
  instagram: 'https://www.instagram.com/biserica.baden/',
  facebook: 'https://www.facebook.com/biserica.baden/',
  whatsapp: 'https://wa.me/41789097998',
  // Same Google Maps place that the parish embeds in its Sway page.
  mapEmbed: (language: string) =>
    `https://www.google.com/maps/embed?pb=${mapPlace}!3m2!1s${language}!2sch!4v1736632069342!5m2!1s${language}!2sch`,
  mapLink: 'https://maps.google.com/?cid=15400832135455458152',
  // Stored locally as src/assets/parish-community.jpg (downloaded 2026-10-13).
  photoSource:
    'https://eus-cdn.sway.static.microsoft/s/X37U2Yn8EICzXBw4/images/BQrP1ognp2oO3W?quality=1600&allowAnimation=false',
  photoPublicationApproved: true,
  metropolisWebsite: 'https://www.mitropolia.eu/',
  metropolisCrestSource:
    'https://www.mitropolia.eu/uploads/image/Logouri/STEMA%20MOREOM%202018.jpg',
  metropolisCrestPublicationApproved: true,
  saintIconSource:
    'https://commons.wikimedia.org/wiki/File:Ikone_Athanasius_von_Alexandria.jpg',
} as const;

type Occasion =
  | { type: 'sundayAfterPentecost'; number: number }
  | { type: 'feast'; feast: FeastKey; vigil: boolean }
  | { type: 'confession' }
  // No service in Baden that day; `services` stays empty and the card shows all day.
  | { type: 'noService' }
  | { type: 'concert' };

interface ScheduleEntry {
  date: string;
  occasion: Occasion;
  changedTime?: boolean;
  services: { kind: ServiceKind; time: string }[];
  // Extra line shown under the services (texts in copy.ts `notes`).
  note?: NoteKey;
  // Icon of the saint or feast, shown on the service card (src/assets/icons/).
  icon?: ImageMetadata;
}

// Source: the parish Sway, "Programul slujbelor pentru luna octombrie";
// 2026-10-13 and 2026-10-14 vigils and 2026-10-17 confession from Părintele Adrian's announcements;
// 2026-10-18 and 2026-10-25 veneration of Saint Paraskeva's vestment from the parish Facebook page, 2026-10-16 and 2026-10-23;
// 2026-10-19 vigil for Saint Gerasimos and 2026-10-26 Saint Demetrius from Părintele Adrian's announcements;
// 2026-11-01 from the parish Facebook page, 2026-10-29; 2026-11-08 from the parish Facebook page, 2026-11-04;
// 2026-11-21 from the parish Facebook page, 2026-11-19; 2026-11-29 from the parish Facebook page, 2026-11-26;
// 2026-11-30 Saint Andrew from the parish Facebook page, 2026-11-29;
// 2026-12-01 vigil for Saints Cleopa, Paisie and Porphyrios from the parish Facebook page, 2026-11-30;
// 2026-12-06 Saint Nicholas from Părintele Adrian's announcement, 2026-12-03;
// 2026-12-11 concert from Părintele Adrian's announcement, 2026-12-07;
// 2026-12-13 from Părintele Adrian's announcement, 2026-12-12;
// 2026-12-20 from the parish Facebook page (Nepsis Elveția program shared by the parish), 2026-12-13,
// with the program replaced by Părintele Adrian's announcement on the parish Facebook page, 2026-12-18
// (12:00 Parastas; the Nepsis carols are a short concert after the Liturgy, no time given).
// Sunday numbering cross-checked with doxologia.ro/calendar-ortodox/202610, /202611 and /202612.
export const schedule: {
  timeZone: string;
  month: number;
  year: number;
  serviceDurationMinutes: number;
  entries: ScheduleEntry[];
} = {
  timeZone: 'Europe/Zurich',
  month: 12,
  year: 2026,
  serviceDurationMinutes: 150,
  entries: [
    {
      date: '2026-09-30',
      occasion: { type: 'feast', feast: 'protection', vigil: true },
      services: [
        { kind: 'vespersLitia', time: '18:00' },
        { kind: 'matins', time: '19:30' },
        { kind: 'liturgy', time: '21:00' },
      ],
    },
    {
      date: '2026-10-04',
      occasion: { type: 'sundayAfterPentecost', number: 19 },
      services: [
        { kind: 'matins', time: '08:30' },
        { kind: 'liturgy', time: '10:30' },
      ],
    },
    {
      date: '2026-10-11',
      occasion: { type: 'sundayAfterPentecost', number: 21 },
      changedTime: true,
      services: [{ kind: 'liturgy', time: '12:00' }],
    },
    {
      date: '2026-10-13',
      occasion: { type: 'feast', feast: 'paraskeva', vigil: true },
      services: [
        { kind: 'vespersLitia', time: '18:00' },
        { kind: 'matins', time: '19:30' },
        { kind: 'liturgy', time: '20:30' },
      ],
    },
    {
      date: '2026-10-14',
      occasion: { type: 'feast', feast: 'pantanassa', vigil: true },
      services: [
        { kind: 'vespersLitia', time: '18:00' },
        { kind: 'matins', time: '19:30' },
        { kind: 'liturgy', time: '20:00' },
      ],
    },
    {
      date: '2026-10-17',
      occasion: { type: 'confession' },
      services: [{ kind: 'confession', time: '09:30' }],
    },
    {
      date: '2026-10-18',
      occasion: { type: 'sundayAfterPentecost', number: 20 },
      services: [
        { kind: 'matins', time: '08:30' },
        { kind: 'liturgy', time: '10:30' },
        { kind: 'venerationParaskevaVestment', time: '12:30' },
      ],
    },
    {
      date: '2026-10-19',
      occasion: { type: 'feast', feast: 'gerasimos', vigil: true },
      services: [
        { kind: 'vespersLitia', time: '18:00' },
        { kind: 'matins', time: '19:30' },
        { kind: 'liturgy', time: '20:30' },
      ],
    },
    {
      date: '2026-10-25',
      occasion: { type: 'sundayAfterPentecost', number: 23 },
      services: [
        { kind: 'matins', time: '08:30' },
        { kind: 'liturgy', time: '10:30' },
        { kind: 'venerationParaskevaVestment', time: '12:30' },
      ],
    },
    {
      date: '2026-10-26',
      occasion: { type: 'feast', feast: 'demetrius', vigil: false },
      services: [
        { kind: 'akathist', time: '06:00' },
        { kind: 'liturgy', time: '06:30' },
      ],
    },
    {
      date: '2026-11-01',
      occasion: { type: 'sundayAfterPentecost', number: 22 },
      services: [
        { kind: 'matins', time: '08:30' },
        { kind: 'liturgy', time: '10:30' },
      ],
    },
    {
      date: '2026-11-08',
      occasion: { type: 'sundayAfterPentecost', number: 24 },
      services: [
        { kind: 'matins', time: '08:30' },
        { kind: 'liturgy', time: '10:30' },
        { kind: 'memorialAgape', time: '12:30' },
      ],
    },
    {
      date: '2026-11-21',
      occasion: { type: 'feast', feast: 'presentationTheotokos', vigil: false },
      services: [
        { kind: 'matins', time: '07:00' },
        { kind: 'liturgy', time: '08:00' },
      ],
    },
    {
      date: '2026-11-29',
      occasion: { type: 'sundayAfterPentecost', number: 30 },
      services: [
        { kind: 'matins', time: '08:30' },
        { kind: 'liturgy', time: '10:30' },
      ],
    },
    {
      date: '2026-11-30',
      occasion: { type: 'feast', feast: 'andrew', vigil: false },
      services: [
        { kind: 'akathist', time: '06:00' },
        { kind: 'liturgy', time: '06:30' },
      ],
    },
    {
      date: '2026-12-01',
      occasion: { type: 'feast', feast: 'cleopaPaisiePorphyrios', vigil: true },
      services: [
        { kind: 'vespersLitia', time: '18:00' },
        { kind: 'matins', time: '19:30' },
        { kind: 'liturgy', time: '20:30' },
      ],
    },
    {
      date: '2026-12-06',
      occasion: { type: 'feast', feast: 'nicholas', vigil: false },
      services: [
        { kind: 'matins', time: '08:30' },
        { kind: 'liturgy', time: '10:30' },
        { kind: 'nicholasChildrenAgape', time: '12:30' },
      ],
      note: 'confessionAfterService',
    },
    {
      date: '2026-12-11',
      occasion: { type: 'concert' },
      services: [{ kind: 'byzantineConcert', time: '19:00' }],
      note: 'concertFreeEntry',
    },
    {
      date: '2026-12-13',
      occasion: { type: 'sundayAfterPentecost', number: 28 },
      changedTime: true,
      services: [
        { kind: 'liturgy', time: '12:00' },
        { kind: 'agapeConferenceCalciu', time: '14:00' },
      ],
    },
    {
      date: '2026-12-20',
      occasion: { type: 'feast', feast: 'sundayBeforeNativity', vigil: false },
      changedTime: true,
      services: [
        { kind: 'matins', time: '08:30' },
        { kind: 'liturgy', time: '10:15' },
        { kind: 'parastas', time: '12:00' },
        { kind: 'parishAssembly', time: '12:30' },
      ],
      note: 'nepsisChoir',
    },
  ],
};

function zonedTimeToUtc(date: string, time: string, timeZone: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const wallClock = Date.UTC(year, month - 1, day, hour, minute);
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const offsetAt = (instant: number) => {
    const parts = Object.fromEntries(
      formatter.formatToParts(new Date(instant)).map((part) => [part.type, part.value]),
    );
    const asUtc = Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      Number(parts.hour),
      Number(parts.minute),
      Number(parts.second),
    );
    return asUtc - instant;
  };
  const firstPass = wallClock - offsetAt(wallClock);
  return new Date(wallClock - offsetAt(firstPass));
}

const weekdayIn = (instant: Date, timeZone: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long' }).format(instant);

export const scheduleEntries = schedule.entries.map((entry) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) {
    throw new Error(`Invalid service date: ${entry.date}`);
  }
  for (const service of entry.services) {
    if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(service.time)) {
      throw new Error(`Invalid service time on ${entry.date}: ${service.time}`);
    }
  }
  if ((entry.services.length === 0) !== (entry.occasion.type === 'noService')) {
    throw new Error(`${entry.date}: only a no-service day may have no services.`);
  }
  let start: Date;
  let end: Date;
  if (entry.occasion.type === 'noService') {
    // Shown for the whole day.
    start = zonedTimeToUtc(entry.date, '00:00', schedule.timeZone);
    end = new Date(start.getTime() + 24 * 60 * 60_000);
  } else {
    const starts = entry.services.map((service) =>
      zonedTimeToUtc(entry.date, service.time, schedule.timeZone),
    );
    start = starts[0];
    end = new Date(starts[starts.length - 1].getTime() + schedule.serviceDurationMinutes * 60_000);
  }
  if (entry.occasion.type === 'sundayAfterPentecost' && weekdayIn(start, schedule.timeZone) !== 'Sunday') {
    throw new Error(`${entry.date} is labelled as a Sunday but is not one.`);
  }
  return { ...entry, start, end };
});

for (let index = 1; index < scheduleEntries.length; index += 1) {
  if (scheduleEntries[index].start <= scheduleEntries[index - 1].start) {
    throw new Error('Schedule entries must be in chronological order.');
  }
}
