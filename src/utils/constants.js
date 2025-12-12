export const SOUND_URLS = {
    STATIC_NOISE: '/sounds/static-noise.mp3',
    CHANNEL_SWITCH: '/sounds/channel-switch.mp3',
    POWER_ON: '/sounds/tv-turn-on.mp3',
    POWER_OFF: '/sounds/tv-turn-off.mp3',
    MENU_CLICK: '/sounds/menu-click.mp3',
    PRINTER: '/sounds/static-noise.mp3', // Placeholder for printer sound
};

export const CHANNEL_MAPPING = {
    1: { id: 'about', label: 'BIO CHANNEL (About)', component: 'AboutPage' },
    2: { id: 'projects', label: 'WORK STATION (Projects)', component: 'ProjectsPage' },
    3: { id: 'skills', label: 'TECH ZONE (Skills)', component: 'SkillsPage' },
    4: { id: 'experience', label: 'CAREER LOG (Experience)', component: 'ExperiencePage' },
    5: { id: 'games', label: 'ARCADE (Games)', component: 'GamesPage' },
    6: { id: 'contact', label: 'INFO DESK (Contact)', component: 'ContactPage' },
};

export const THEME_COLORS = {
    RETRO_BEIGE: '#E0D8C0',
    CRT_GREEN: '#39FF14',
    WOOD_BROWN: '#5D4037',
    CRT_BLACK: '#111111',
};
