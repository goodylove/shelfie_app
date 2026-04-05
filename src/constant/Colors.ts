// export const Colors = {
//     primary: '#4F46E5', // modern indigo (cleaner than iOS blue)
//     warning: '#F59E0B',

//     dark: {
//         title: '#F9FAFB',
//         text: '#E5E7EB',
//         background: '#0B0F19',
//         color: '#E5E7EB',

//         navBackground: '#111827',
//         uiBackground: '#1F2937',

//         iconColor: '#9CA3AF',
//         iconColorFocused: '#4F46E5',
//     },

//     light: {
//         title: '#111827',
//         text: '#373951',
//         background: '#F9FAFB',
//         color: '#374151',

//         navBackground: '#FFFFFF',
//         uiBackground: '#F3F4F6',

//         iconColor: '#6B7280',
//         iconColorFocused: '#4F46E5',
//     }
// } as const;

export const Colors = {
    primary: '#B45309',        // warm amber brown — like aged paper/leather
    primaryLight: '#D97706',   // lighter amber for highlights

    warning: '#F59E0B',
    error: '#DC2626',
    success: '#16A34A',

    dark: {
        title: '#FEF3C7',          // warm cream white
        text: '#FDE68A',           // soft warm yellow-white
        subtext: '#92400E',        // muted brown
        background: '#1C1008',     // very dark warm brown (like a dark library)
        navBackground: '#271810',  // slightly lighter dark brown
        uiBackground: '#2D1F12',   // card/ui surfaces
        border: '#78350F',         // subtle warm border
        iconColor: '#92400E',
        iconColorFocused: '#D97706',
    },

    light: {
        title: '#1C1008',          // deep dark brown
        text: '#292524',           // warm near-black
        subtext: '#78716C',        // muted warm gray
        background: '#FFFBEB',     // warm off-white (like book paper)
        navBackground: '#FEF3C7',  // cream nav bar
        uiBackground: '#FDE68A',   // soft yellow card surfaces
        border: '#D6D3D1',         // subtle warm border
        iconColor: '#A8A29E',
        iconColorFocused: '#B45309',
    }
} as const;