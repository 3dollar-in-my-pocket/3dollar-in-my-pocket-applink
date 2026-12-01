import type {ReactNode} from 'react';
import './Games.css';

// 문구·아이콘은 붕어빵 내기 웹(VITE_GAMES_URL)의 /g, /c/dalgona 화면과 맞춘다.
const DALGONA_SHAPES = {
    circle: {
        label: '원',
        description: '매끈한 곡선 하나. 처음이라면 여기서 손을 풀어요.',
        groove: <circle cx="50" cy="50" r="34" className="groove"/>,
    },
    star: {
        label: '별',
        description: '뾰족한 꼭짓점 다섯 개. 모서리에서 속도를 줄여요.',
        groove: <path className="groove" d="M50 12 L59.99 38.25 L88.04 39.64 L66.17 57.25 L73.51 84.36 L50 69 L26.49 84.36 L33.83 57.25 L11.96 39.64 L40.01 38.25Z"/>,
    },
    tree: {
        label: '트리',
        description: '층층이 꺾이는 가지와 좁은 기둥. 꺾이는 곳마다 조심해요.',
        groove: <path className="groove" d="M50 12 L66 34 L58 34 L74 54 L64 54 L82 76 L56 76 L56 88 L44 88 L44 76 L18 76 L36 54 L26 54 L42 34 L34 34Z"/>,
    },
    fish: {
        label: '붕어빵',
        description: '지느러미와 꼬리가 들쭉날쭉해서 가장 어려워요. 조금만 삐끗해도 깨져요.',
        groove: <path className="groove" d="M72.19 42.82 L71.55 41.68 L70.81 40.58 L69.98 39.50 L69.06 38.46 L68.06 37.46 L66.98 36.50 L65.82 35.59 L64.59 34.73 L63.28 33.91 L61.91 33.16 L60.49 31.15 L59.00 28.03 L57.46 25.60 L55.88 24.29 L54.26 24.34 L52.60 25.70 L50.92 28.05 L49.21 27.79 L47.48 24.81 L45.74 22.74 L44.00 22.00 L42.26 22.74 L40.52 24.81 L38.79 27.79 L37.08 28.05 L35.40 25.70 L33.74 24.34 L32.12 24.29 L30.54 25.60 L29.00 28.03 L27.51 31.15 L26.09 33.16 L24.72 33.91 L23.41 34.73 L22.18 35.59 L21.02 36.50 L19.94 37.46 L18.94 38.46 L18.02 39.50 L17.19 40.58 L16.45 41.68 L15.81 42.82 L15.26 43.98 L14.81 45.16 L14.46 46.35 L16.19 47.56 L18.04 48.78 L20.00 50.00 L18.04 51.22 L16.19 52.44 L14.46 53.65 L14.81 54.84 L15.26 56.02 L15.81 57.18 L16.45 58.32 L17.19 59.42 L18.02 60.50 L18.94 61.54 L19.94 62.54 L21.02 63.50 L22.18 64.41 L23.41 65.27 L24.72 66.09 L26.09 66.84 L27.51 67.55 L29.00 68.19 L30.54 69.99 L32.12 71.64 L33.74 72.99 L35.40 73.89 L37.08 74.27 L38.79 74.09 L40.52 73.41 L42.26 72.33 L44.00 71.00 L45.74 70.96 L47.48 70.86 L49.21 70.68 L50.92 70.43 L52.60 70.12 L54.26 69.73 L55.88 69.28 L57.46 68.77 L59.00 68.19 L60.49 67.55 L61.91 66.84 L63.28 66.09 L64.59 65.27 L65.82 64.41 L66.98 63.50 L68.06 62.54 L69.06 61.54 L69.98 60.50 L70.81 59.42 L71.55 58.32 L72.19 57.18 L76.00 57.00 L87.00 71.00 L80.00 50.00 L87.00 29.00 L76.00 43.00Z"/>,
    },
} as const;

type DalgonaShape = keyof typeof DALGONA_SHAPES;

type GamePage = {
    pill: string;
    headline: [string, string];
    description: string;
    icon: ReactNode;
    banner?: string;
    cta: string;
};

const isDalgonaShape = (shape: string): shape is DalgonaShape => shape in DALGONA_SHAPES;

// 게임 웹의 점수 표기(rt)와 동일: 75444 → "75.4"
const formatDalgonaScore = (score: number) => (Math.floor(score / 100) / 10).toFixed(1);

const FishIcon = () => (
    <svg className="games-icon" width="120" height="71" viewBox="-6 0 186 110" aria-hidden="true">
        <path d="M128 55 C140 38 156 22 172 18 C166 38 166 72 172 92 C156 88 140 72 128 55Z" fill="#ffd23f" stroke="#7a3a22" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M142 46 L160 34 M144 55 L164 55 M142 64 L160 76" stroke="#7a3a22" strokeWidth="4" strokeLinecap="round"/>
        <path d="M62 22 C74 8 98 8 108 22Z" fill="#ffd23f" stroke="#7a3a22" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M10 56 C10 30 38 18 72 18 C104 18 128 32 134 55 C128 80 104 92 72 92 C38 92 10 82 10 56Z" fill="#ffd23f" stroke="#7a3a22" strokeWidth="5"/>
        <g stroke="#e3a21a" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M66 40 q7 7 0 14 M84 38 q7 7 0 14 M102 40 q7 7 0 14"/>
            <path d="M75 58 q7 7 0 14 M93 58 q7 7 0 14 M111 58 q6 6 0 12"/>
        </g>
        <path d="M18 66 q6 6 14 4" stroke="#7a3a22" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <circle cx="34" cy="46" r="6" fill="#7a3a22"/>
        <circle cx="36" cy="44" r="2" fill="#fff"/>
    </svg>
);

const CandyIcon = ({shape}: { shape?: DalgonaShape }) => (
    <svg className="games-icon games-candy" width="120" height="120" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="48" className="disc"/>
        <circle cx="50" cy="50" r="44" className="disc-in"/>
        {shape && DALGONA_SHAPES[shape].groove}
    </svg>
);

const friendsPage: GamePage = {
    pill: '친구랑 내기',
    headline: ['오늘 붕어빵은', '누가 살까요?'],
    description: '사다리·복불복·폭탄 돌리기 중 하나를 골라 방을 만들어 보세요. 링크만 보내면 친구들이 각자 자기 폰으로 바로 들어와요.',
    icon: <FishIcon/>,
    cta: '방 만들고 친구 부르기',
};

/** gamePath: `/games` 뒤의 경로 (예: `c/dalgona-circle`, `g`) */
export const getGamePage = (gamePath: string, search: string): GamePage => {
    const [section, gameId = ''] = gamePath.split('/').filter(Boolean);

    if (section === 'c' && gameId.startsWith('dalgona')) {
        const shape = gameId.slice('dalgona-'.length);
        if (!isDalgonaShape(shape)) {
            return {
                pill: '달고나 뽑기',
                headline: ['깨뜨리지 않고', '끝까지 뽑을 수 있을까요?'],
                description: '',
                icon: <CandyIcon shape="fish"/>,
                cta: '달고나 뽑기 도전하기',
            };
        }

        const {label, description} = DALGONA_SHAPES[shape];
        const params = new URLSearchParams(search);
        const challenger = params.get('from')?.trim();
        const score = Number(params.get('s'));
        const challenged = Boolean(challenger) && Number.isFinite(score) && score > 0;

        return {
            pill: `달고나 ${label} 모양`,
            headline: ['결대로 조심조심', `${label} 모양을 뽑아 보세요`],
            description,
            icon: <CandyIcon shape={shape}/>,
            banner: challenged
                ? `${challenger} 님이 ${formatDalgonaScore(score)}점을 받았어요. 이 점수, 넘을 수 있을까요?`
                : '이번 주 랭킹은 월요일에 새로 시작해요. 지금 기록을 남겨 보세요!',
            cta: challenged ? '도전장 받고 뽑기' : `${label} 모양 도전하기`,
        };
    }

    return friendsPage;
};

const Games = ({page}: { page: GamePage }) => (
    <header className="games-hero">
        <span className="games-pill">{page.pill}</span>
        <h1 className="games-headline">
            {page.headline[0]}<br/>
            <em>{page.headline[1]}</em>
        </h1>
        <p className="games-desc">{page.description}</p>
        <div className="games-icon-wrap">{page.icon}</div>
        {page.banner && <p className="games-banner">{page.banner}</p>}
    </header>
);

export default Games;
