// All structured content for the site, kept separate from presentation.

export const HERO_STATS = [
  { count: 8, label: 'Core Features' },
  { count: 7, label: 'Epics Delivered' },
  { count: 330, label: 'Dev Hours' },
]

export const CAPABILITIES = [
  { icon: '🌱', title: 'Growth Monitoring', text: 'Track plant condition and growth data the moment it changes.' },
  { icon: '💧', title: 'Smart Irrigation', text: 'Manage and control watering across every zone of the farm.' },
  { icon: '📊', title: 'Environment Analysis', text: 'Read weather conditions and renewable energy at a glance.' },
  { icon: '🎓', title: 'Training Rooms', text: 'Spaces built for learning, meetings, and decision-making.' },
]

export const FEATURES = [
  { n: '01', icon: '🌾', title: 'Growth Monitoring', text: 'Real-time tracking of crop status and growth data as plants mature through their stages.', en: 'Growth Monitoring' },
  { n: '02', icon: '💧', title: 'Irrigation System', text: 'Full management and control of watering processes across active farm zones.', en: 'Irrigation System' },
  { n: '03', icon: '📈', title: 'Interactive Dashboards', text: 'Growth and water-consumption data presented visually on in-world VR panels.', en: 'Interactive Dashboards' },
  { n: '04', icon: '🚪', title: 'Room Navigation', text: 'Smooth movement between the different areas and zones of the system.', en: 'Room Navigation' },
  { n: '05', icon: '🎓', title: 'Training Room', text: 'An interactive learning environment for guiding and onboarding the user.', en: 'Training Room' },
  { n: '06', icon: '🌦️', title: 'Dynamic Weather', text: 'Simulated weather conditions with a full day-and-night cycle.', en: 'Dynamic Weather' },
  { n: '07', icon: '☀️', title: 'Solar Energy', text: "Panels store energy by day and power the farm's lighting at night.", en: 'Solar Energy' },
  { n: '08', icon: '🤝', title: 'Meeting Area', text: 'A dedicated space to discuss data and make informed decisions together.', en: 'Meeting Area' },
]

// Farm Guide destinations -> map to a scene image key in ASSETS
export const DESTINATIONS = [
  { ic: '🌽', name: 'Crop Field', sub: 'Corn & wheat rows', img: 'crop_fields' },
  { ic: '🤝', name: 'Meeting Area', sub: 'Discuss & decide', img: 'meeting_day' },
  { ic: '📊', name: 'Smart Screens', sub: 'Live dashboards', img: 'growth_monitor' },
  { ic: '🎓', name: 'Training Room', sub: 'Learn the systems', img: 'training_room' },
]

export const GALLERY = [
  { k: 'farm_overview', t: 'Farm Environment', s: 'Overview', size: 'lg' },
  { k: 'meeting_day', t: 'Meeting & Control Area', s: 'Day mode', size: 'sm' },
  { k: 'crop_fields', t: 'Crop Fields', s: 'Corn & wheat', size: 'sm' },
  { k: 'meeting_interior', t: 'Meeting Room', s: 'Interior', size: 'lg' },
  { k: 'training_ext', t: 'Training Building', s: 'Exterior', size: 'sm' },
  { k: 'night_mode', t: 'Night Mode', s: 'Solar lighting', size: 'sm' },
  { k: 'growth_monitor', t: 'Crop Growth Monitor', s: 'Dashboard', size: 'sm' },
  { k: 'irrigation_tablet', t: 'Smart Irrigation Tablet', s: 'Live zones', size: 'sm' },
  { k: 'irrigation_simulator', t: 'Irrigation System Simulator', s: '3D field model', size: 'lg' },
  { k: 'weather_control', t: 'Weather Control', s: 'Dynamic', size: 'sm' },
  { k: 'daynight_control', t: 'Day / Night Control', s: 'Environment', size: 'sm' },
  { k: 'training_room', t: 'Training Room', s: 'Learn', size: 'sm' },
  { k: 'solar_building', t: 'Solar Energy Building', s: 'Renewable', size: 'sm' },
]

export const STEPS = [
  ['Enter the system', 'Put on the headset and step into the farm.'],
  ['Open the dashboard', 'Bring up the interactive VR control panels.'],
  ['Check growth data', 'Review real-time crop growth and health.'],
  ['Check irrigation', 'Inspect water levels and active zones.'],
  ['Read the weather', 'See current conditions and forecasts.'],
  ['Move between rooms', 'Navigate across the farm environment.'],
  ['Join the training room', 'Learn the systems interactively.'],
  ['Discuss at the meeting area', 'Talk through the data together.'],
  ['Make data-driven decisions', 'Act on everything you have learned.'],
]

export const EPICS = [
  ['Growth Monitoring System', 55],
  ['Irrigation System', 50],
  ['Navigation, Training & Decision', 50],
  ['VR UI & Interactive Dashboards', 50],
  ['Smart Environment & Weather', 45],
  ['Sustainability & Awareness', 45],
  ['Agile, QA & Optimization', 35],
]
export const EPICS_MAX = 55

export const METRICS = [
  { big: '330', sub: 'Dev hours', count: 330 },
  { big: '7', sub: 'Epics', count: 7 },
  { big: '8', sub: 'Features', count: 8 },
  { big: '100%', sub: 'Agile in ClickUp' },
]

export const SUSTAINABILITY = [
  { cls: '', ic: '🌱', title: 'Environmental Sustainability', text: 'Encourages responsible management of agricultural resources and sustainable farming practices.' },
  { cls: 'aqua', ic: '💧', title: 'Smart Irrigation', text: 'Highlights the importance of saving water and managing irrigation resources wisely.' },
  { cls: '', ic: '☀️', title: 'Solar Energy', text: 'Solar panels store energy during the day and provide lighting through the night.' },
  { cls: 'sky', ic: '🌦️', title: 'Dynamic Weather', text: 'Demonstrates how environmental conditions affect crops and decision-making.' },
  { cls: '', ic: '📊', title: 'Data-Driven Decisions', text: 'Every choice in the farm is backed by live data from connected systems.' },
  { cls: 'aqua', ic: '🤝', title: 'Collaborative Space', text: 'A meeting area for discussing data and reaching decisions together.' },
]

export const NAV_LINKS = [
  ['#vision', 'Vision'],
  ['#features', 'Features'],
  ['#guide', 'Guide'],
  ['#harvest', 'Harvest'],
  ['#gallery', 'Gallery'],
  ['#workflow', 'Workflow'],
  ['#epics', 'Build'],
]
