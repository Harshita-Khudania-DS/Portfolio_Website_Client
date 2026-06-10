/**
 * Admin Dashboard - Frontend Logic Complete
 */

// ----------------------------------------------------
// State & Constants
// ----------------------------------------------------
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';
const STORAGE_KEY = 'portfolio_data';
const AUTH_KEY = 'portfolio_admin_auth';

const INITIAL_PORTFOLIO_DATA = {
    version: 3,
    hero: {
        title: 'PRASHANT VERMA',
        subtitle: 'Helping professionals become <span class="text-gradient">𝗔𝗜-𝗲𝗻𝗮𝗯𝗹𝗲𝗱</span> 𝗦𝗰𝗿𝘂𝗺 𝗠𝗮𝘀𝘁𝗲𝗿𝘀, 𝗔𝗴𝗶𝗹𝗲 𝗖𝗼𝗮𝗰𝗵𝗲𝘀 & 𝗣𝗠𝘀',
        tagline: 'job-ready, confident & leadership-driven. From 𝗔𝗜 & 𝗔𝗴𝗲𝗻𝘁𝗶𝗰 𝗔𝗜 𝗶𝗻 𝗦𝗰𝗿𝘂𝗺 to real-world tools & prompts.',
        status: 'Online',
        coverImage: 'https://static.topmate.io/4FQbudj6fkJL4QocWhaBb6.jpg'
    },
    about: {
        description: `𝐈'𝐦 𝐏𝐫𝐚𝐬𝐡𝐚𝐧𝐭 𝐕𝐞𝐫𝐦𝐚 – 𝐀𝐈 & 𝐀𝐠𝐢𝐥𝐞 𝐂𝐨𝐚𝐜𝐡, 𝐀𝐠𝐞𝐧𝐭𝐢𝐜 𝐀𝐈 𝐏𝐫𝐚𝐜𝐭𝐢𝐭𝐢𝐨𝐧𝐞𝐫 & 𝐏𝐫𝐨𝐝𝐮𝐜𝐭𝐢𝐯𝐢𝐭𝐲 𝐏𝐨𝐰𝐞𝐫𝐡𝐨𝐮𝐬𝐞 𝐨𝐧 𝐚 𝐦𝐢𝐬𝐬𝐢𝐨𝐧 𝐭𝐨 𝐭𝐫𝐚𝐧𝐬𝐟𝐨𝐫𝐦 𝐡𝐨𝐰 𝐩𝐫𝐨𝐟𝐞𝐬𝐬𝐢𝐨𝐧𝐚𝐥𝐬 𝐠𝐫𝐨𝐰, 𝐥𝐞𝐚𝐝 & 𝐝𝐞𝐥𝐢𝐯𝐞𝐫 𝐰𝐢𝐭𝐡 𝐀𝐈.\n\n𝐈'𝐯𝐞 𝐞𝐦𝐩𝐨𝐰𝐞𝐫𝐞𝐝 𝟔,𝟎𝟎𝟎+ 𝐩𝐫𝐨𝐟𝐞𝐬𝐬𝐢𝐨𝐧𝐚𝐥𝐬, 𝐦𝐞𝐧𝐭𝐨𝐫𝐞𝐝 𝟑,𝟎𝟎𝟎+ 𝐒𝐜𝐫𝐮𝐦 𝐌𝐚𝐬𝐭𝐞𝐫𝐬, 𝐚𝐧𝐝 𝐛𝐮𝐢𝐥𝐭 𝐚 𝟑𝟓,𝟎𝟎𝟎+ 𝐥𝐞𝐚𝐫𝐧𝐢𝐧𝐠 𝐞𝐜𝐨𝐬𝐲𝐬𝐭𝐞𝐦. 𝐓𝐡𝐫𝐨𝐮𝐠𝐡 𝟐,𝟎𝟎𝟎+ 𝐩𝐮𝐛𝐥𝐢𝐬𝐡𝐞𝐝 𝐢𝐧𝐬𝐢𝐠𝐡𝐭𝐬, 𝟏,𝟓𝟎𝟎+ 𝐥𝐢𝐯𝐞 𝐬𝐞𝐬𝐬𝐢𝐨𝐧𝐬 & 𝐡𝐚𝐧𝐝𝐬-𝐨𝐧 𝐀𝐈 𝐰𝐨𝐫𝐤𝐬𝐡𝐨ps, 𝐈 𝐡𝐞𝐥𝐩 𝐥𝐞𝐚𝐝𝐞𝐫𝐬 𝐮𝐧𝐥𝐨𝐜𝐤 𝐚𝐠𝐢𝐥𝐢𝐭𝐲, 𝐜𝐥𝐚𝐫𝐢𝐭𝐲 & 𝐯𝐞𝐥𝐨𝐜𝐢𝐭𝐲.\n\n𝐖𝐡𝐚𝐭 𝐈 𝐁𝐫𝐢𝐧𝐠 𝐭𝐨 𝐭𝐡𝐞 𝐓𝐚𝐛𝐥𝐞\n→ 𝐀𝐈 & 𝐀𝐠𝐞𝐧𝐭𝐢𝐜 𝐀𝐈 𝐒𝐭𝐫𝐚𝐭𝐞𝐠𝐢𝐬𝐭 | 𝐀𝐈 𝐚𝐠𝐞𝐧𝐭𝐬 𝐢𝐧 𝐒𝐜𝐫𝐮𝐦, 𝐉𝐢𝐫𝐚 & 𝐰𝐨𝐫𝐤𝐟𝐥𝐨𝐰𝐬\n→ 𝐀𝐠𝐢𝐥𝐞 𝐄𝐯𝐚𝐧𝐠𝐞𝐥𝐢𝐬𝐭 | 𝐒𝐜𝐫𝐮𝐦, 𝐊𝐚𝐧𝐛𝐚𝐧, 𝐒𝐀𝐅𝐞, 𝐗𝐏 & 𝐋𝐞𝐚𝐧\n→ 𝐉𝐢𝐫𝐚, 𝐂𝐨𝐧𝐟𝐥𝐮𝐞𝐧𝐜𝐞, 𝐞𝐚𝐳𝐲𝐁𝐈 & 𝐃𝐞𝐯𝐎𝐩𝐬 𝐏𝐫𝐨 | 𝐀𝐈-𝐩𝐨𝐰𝐞𝐫𝐞𝐝 𝐚𝐮𝐭𝐨𝐦𝐚𝐭𝐢𝐨𝐧\n→ 𝐋𝐢𝐧𝐤𝐞𝐝𝐈𝐧 𝐆𝐫𝐨𝐰𝐭𝐡 𝐌𝐞𝐧𝐭𝐨𝐫 | 𝐕𝐢𝐬𝐢𝐛𝐢𝐥𝐢𝐭𝐲 𝐭𝐡𝐚𝐭 𝐠𝐞𝐭𝐬 𝐫𝐞𝐬𝐮𝐥𝐭𝐬\n→ 𝐖𝐞𝐛𝐢𝐧𝐚𝐫 & 𝐂𝐨𝐦𝐦𝐮𝐧𝐢𝐭𝐲 𝐋𝐞𝐚𝐝𝐞𝐫 | 𝟏,𝟓𝟎𝟎+ 𝐡𝐢𝐠𝐡-𝐢𝐦𝐩𝐚𝐜𝐭 𝐬𝐞𝐬𝐬𝐢𝐨𝐧𝐬\n\n𝗠𝘆 𝗜𝗺𝗽𝗮𝗰𝘁 𝗯𝘆 𝗡𝘂𝗺𝗯𝗲𝗿𝘀\n𝟔,𝟎𝟎𝟎+ 𝐏𝐫𝐨𝐟𝐞𝐬𝐬𝐢𝐨𝐧𝐚𝐥𝐬 𝐄𝐦𝐩𝐨𝐰𝐞𝐫𝐞𝐝\n𝟑,𝟎𝟎𝟎+ 𝐒𝐜𝐫𝐮𝐦 𝐌𝐚𝐬𝐭𝐞𝐫s 𝐌𝐞𝐧𝐭𝐨𝐫𝐞𝐝\n𝟐,𝟎𝟎𝟎+ 𝐈𝐧𝐬𝐢𝐠𝐡𝐭𝐬 𝐏𝐮𝐛𝐥𝐢𝐬𝐡𝐞𝐝 𝐨𝐧 𝐀𝐈 & 𝐀𝐠𝐢𝐥𝐞\n𝟏,𝟓𝟎𝟎+ 𝐋𝐢𝐯𝐞 𝐓𝐫𝐚𝐢𝐧𝐢𝐧𝐠𝐬, 𝐖𝐨𝐫𝐤𝐬𝐡𝐨𝐩𝐬 & 𝐀𝐈 𝐒𝐞𝐬𝐬𝐢𝐨𝐧𝐬\n𝟑𝟓,𝟎𝟎𝟎+ 𝐏𝐫𝐨𝐟𝐞𝐬𝐬𝐢𝐨𝐧𝐚𝐥𝐬 𝐢𝐧 𝐌𝐲 𝐋𝐞𝐚𝐫𝐧𝐢𝐧𝐠 𝐄𝐜𝐨𝐬𝐲𝐬𝐭𝐞𝐦\n𝟔𝟎𝟎+ 𝐆𝐥𝐨𝐰𝐢𝐧𝐠 𝐓𝐞𝐬𝐭𝐢𝐦𝐨𝐧𝐢𝐚𝐥𝐬\n\n𝐃𝐨𝐦𝐚𝐢𝐧𝐬 𝐄𝐦𝐩𝐨𝐰𝐞𝐫𝐞𝐝\n𝐀𝐈/𝐌𝐋, 𝐃𝐚𝐭𝐚 𝐒𝐜𝐢𝐞𝐧𝐜𝐞, 𝐓𝐞𝐥𝐞𝐜𝐨𝐦, 𝐇𝐞𝐚𝐥𝐭𝐡𝐜𝐚𝐫𝐞, 𝐄-𝐜𝐨𝐦𝐦𝐞𝐫𝐜𝐞, 𝐅𝐚𝐬𝐡𝐢𝐨𝐧 𝐓𝐞𝐜𝐡\n\n"𝐈𝐧𝐧𝐨𝐯𝐚𝐭𝐢𝐨𝐧 𝐢𝐬 𝐦𝐞𝐚𝐧𝐢𝐧𝐠𝐥𝐞𝐬𝐬 𝐰𝐢𝐭𝐡𝐨𝐮𝐭 𝐞𝐱𝐞𝐜𝐮𝐭𝐢𝐨𝐧. 𝐈 𝐡𝐞𝐥𝐩 𝐩𝐫𝐨𝐟𝐞𝐬𝐬𝐢𝐨𝐧𝐚𝐥𝐬 𝐧𝐨𝐭 𝐣𝐮𝐬𝐭 𝐥𝐞𝐚𝐫𝐧 𝐀𝐠𝐢𝐥𝐞 — 𝐛𝐮𝐭 𝐥𝐢𝐯𝐞 𝐢𝐭 𝐰𝐢𝐭𝐡 𝐀𝐈."\n𝐖𝐚𝐧𝐭 𝐭𝐨 𝐝𝐫𝐢𝐯𝐞 𝐀𝐠𝐢𝐥𝐞 𝐭𝐫𝐚𝐧𝐬𝐟𝐨𝐫𝐦𝐚𝐭𝐢𝐨𝐧 𝐰𝐢𝐭𝐡 𝐀𝐈 & 𝐀𝐠𝐞𝐧𝐭𝐢𝐜 𝐀𝐈, 𝐛𝐨𝐨𝐬𝐭 𝐭𝐞𝐚𝐦 𝐩𝐞𝐫𝐟𝐨𝐫𝐦𝐚𝐧𝐜𝐞, 𝐨𝐫 𝐧𝐞𝐞𝐝 𝐜𝐚𝐫𝐞𝐞𝐫 𝐦𝐞𝐧𝐭𝐨𝐫𝐬𝐡𝐢𝐩 𝐭𝐡𝐚𝐭 𝐝𝐞𝐥𝐢𝐯𝐞𝐫𝐬 — 𝐲𝐨𝐮'𝐫𝐞 𝐢𝐧 𝐭𝐡𝐞 𝐫𝐢𝐠𝐡𝐭 𝐩𝐥𝐚𝐜𝐞.`,
        skills: 'AI & Agentic AI Strategist, Agile Evangelist, Scrum, Kanban, SAFe, XP, Lean, Jira, Confluence, eazyBI, DevOps Pro, LinkedIn Growth Mentor, Webinar & Community Leader',
        image: ''
    },
    sessions: [
        { id: '_s1', title: '𝐁𝐨𝐨𝐤 𝐚 𝟏:𝟏 𝐜𝐚𝐥𝐥', image: '', shortDesc: '𝐈𝐧𝐭𝐞𝐫𝐯𝐢𝐞𝐰 𝐏𝐫𝐞𝐩 | 𝐂𝐚𝐫𝐞𝐞𝐫 𝐆𝐮𝐢𝐝𝐞 | 𝐑𝐞𝐬𝐮𝐦𝐞 𝐑𝐞𝐯𝐢𝐞𝐰 | 𝐓𝐫𝐚𝐢𝐧𝐢𝐧𝐠 |', tags: '1:1 Call', time: 'Video meeting • 30 mins', price: '2400', originalPrice: '2888', isActive: true },
        { id: '_s2', title: 'Got Questions?', image: '', shortDesc: 'Reach us for any inquiry on SM Job challenges', tags: 'Priority DM', time: 'Priority DM • a day reply', price: '87', originalPrice: '299', isActive: true }
    ],
    workshops: [
        { id: '_w0', title: '🤖 𝗔𝗴𝗲𝗻𝘁𝗶𝗰 𝗔𝗜 𝗶𝗻 𝗦𝗰𝗿𝘂𝗺 : 𝐌𝐚𝐬𝐭𝐞𝐫 𝐂𝐥𝐚𝐬𝐬', image: 'https://static.topmate.io/jwehorhV7QVTt2KmhfMHFT.png', shortDesc: '𝐃𝐨𝐧\'𝐭 𝐭𝐡𝐢𝐧𝐤 𝐉𝐮𝐬𝐭 𝐫𝐞𝐠𝐢𝐬𝐭𝐞𝐫 𝐀𝐈 𝐢𝐬 𝐧𝐨𝐭 𝐟𝐮𝐭𝐮𝐫𝐞 𝐢𝐭𝐬 𝐫𝐞𝐚𝐥𝐢𝐭𝐲 𝐧𝐨𝐰 !', tags: 'Master Class', price: '3660', originalPrice: '10005', isActive: true },
        { id: '_w2', title: '𝐃𝐞𝐯𝐎𝐩𝐬 𝐟𝐨𝐫 𝐒𝐜𝐫𝐮𝐦 𝐌𝐚𝐬𝐭𝐞𝐫', image: 'https://static.topmate.io/oSfxhRqctfyYyPmHcQSzk6.png', shortDesc: '𝐓𝐞𝐜𝐡𝐧𝐢𝐜𝐚𝐥 𝐚𝐰𝐚𝐫𝐞𝐧𝐞𝐬𝐬 𝐒𝐌 𝐧𝐞𝐞𝐝 𝐛𝐮𝐭 𝐜𝐞𝐫𝐭𝐢𝐟𝐢𝐜𝐚𝐭𝐢𝐨𝐧𝐬 𝐝𝐨𝐧\'𝐭 𝐭𝐞𝐚𝐜𝐡', tags: 'Digital Product', price: '2400', originalPrice: '3888', isActive: true },
        { id: '_w4', title: '𝗲𝗮𝘇𝘆𝗕𝗜 — Build Powerful Jira Dashboards', image: 'https://static.topmate.io/sQCY8srrEtwLiWL9RFhyvs.png', shortDesc: 'Comprehensive dashboard setup', tags: 'Digital Product', price: '2400', originalPrice: '4002', isActive: true },
        { id: '_w5', title: '𝐒𝐀𝐅𝐞 𝐒𝐜𝐫𝐮𝐦 𝐌𝐚𝐬𝐭𝐞𝐫 𝐖𝐨𝐫𝐤𝐬𝐡𝐨𝐩 – 𝐃𝐢𝐠𝐢𝐭𝐚𝐥 𝐑𝐞𝐜𝐨𝐫𝐝𝐢𝐧𝐠', image: 'https://static.topmate.io/oSfxhRqctfyYyPmHcQSzk6.png', shortDesc: '𝐑𝐞𝐚𝐝𝐲-𝐭𝐨-𝐔𝐬𝐞 𝐓𝐞𝐦𝐩𝐥𝐚𝐭𝐞𝐬 + 𝐒𝐀𝐅𝐞 & 𝐑𝐓𝐄 𝐢𝐧𝐭𝐞𝐫𝐯𝐢𝐞𝐰 𝐐&𝐀 𝐩𝐚𝐜𝐤', tags: 'Digital Product', price: '4821', originalPrice: '8000', isActive: true }
    ],
    packages: [
        { id: '_p1', name: '𝐀𝐈 𝐟𝐨𝐫 𝐒𝐜𝐫𝐮𝐦 + 𝐀𝐠𝐞𝐧𝐭 𝐀𝐈 𝐢𝐧 𝐒𝐜𝐫𝐮𝐦', image: 'https://static.topmate.io/jwehorhV7QVTt2KmhfMHFT.png', desc: '100% 𝗽𝗿𝗮𝗰𝘁𝗶𝗰𝗮𝗹. 𝗥𝗲𝗮𝗹 𝘃𝗮𝗹𝘂𝗲. 𝗣𝗿𝗼𝘃𝗲𝗻 𝗯𝘆 𝘁𝗲𝘀𝘁𝗶𝗺𝗼𝗻𝗶𝗮𝗹𝘀. (Includes 5 products: AI for Scrum, Agentic AI, Jira/Confluence AI...).', price: '4920', originalPrice: '12324', isActive: true },
        { id: '_p2', name: '𝐉𝐢𝐫𝐚 + 𝐀𝐈: 𝐂𝐨𝐦𝐩𝐥𝐞𝐭𝐞 𝐓𝐨𝐨𝐥𝐤𝐢𝐭', image: 'https://static.topmate.io/sQCY8srrEtwLiWL9RFhyvs.png', desc: '𝗠𝗮𝘀𝘁𝗲𝗿 𝗝𝗶𝗿𝗮, 𝗱𝗮𝘀𝗵𝗯𝗼𝗮𝗿𝗱𝘀, 𝗿𝗼𝗮𝗱𝗺𝗮𝗽𝘀 & 𝗔𝗜 𝗶𝗻 𝗼𝗻𝗲 𝗸𝗶𝘁. (Includes 5 products).', price: '4920', originalPrice: '10660', isActive: true },
        { id: '_p3', name: '𝗔𝗜 & 𝗣𝗿𝗼𝗷𝗲𝗰𝘁 𝗠𝗮𝗻𝗮𝗴𝗲𝗺𝗲𝗻𝘁 𝗧𝗼𝗼𝗹𝗸𝗶𝘁', image: 'https://static.topmate.io/kQeU9vbt2QonFqHvsZzBFk.png', desc: '𝗥𝗲𝗰𝗼𝗿𝗱𝗲𝗱 𝗩𝗶𝗱𝗲𝗼𝘀, 𝗣𝗿𝗼𝗺𝗽𝘁 𝗧𝗲𝗺𝗽𝗹𝗮𝘁𝗲𝘀 & 𝗜𝗻𝘁𝗲𝗿𝘃𝗶𝗲𝘄 𝗚𝘂𝗶𝗱𝗲𝘀. (Includes 3 products).', price: '4551', originalPrice: '6460', isActive: true },
        { id: '_p4', name: '𝐒𝐜𝐫𝐮𝐦 𝐌𝐚𝐬𝐭𝐞𝐫 - 𝐂𝐨𝐦𝐩𝐥𝐞𝐭𝐞 𝐏𝐚𝐜𝐤𝐚𝐠𝐞', image: 'https://static.topmate.io/oSfxhRqctfyYyPmHcQSzk6.png', desc: '𝐏𝐫𝐚𝐜𝐭𝐢𝐜𝐚𝐥 𝐒𝐜𝐫𝐮𝐦 + 𝐭𝐨𝐨𝐥𝐬 + 𝐢𝐧𝐭𝐞𝐫𝐯𝐢𝐞𝐰𝐬 𝐢𝐧 𝐨𝐧𝐞 𝐩𝐚𝐜𝐤𝐚𝐠𝐞. (Includes 53 products).', price: '7863', originalPrice: '44757', isActive: true },
        { id: '_p5', name: '𝗔𝗜 + 𝐀𝐳𝐮𝐫𝐞𝐃𝐞𝐯𝐎𝐩𝐬 𝐂𝐨𝐦𝐩𝐥𝐞𝐭𝐞 𝐒𝐞𝐭𝐮𝐩', image: 'https://static.topmate.io/jwehorhV7QVTt2KmhfMHFT.png', desc: 'Two powerful recorded workshops. One complete toolkit. (Includes 2 products).', price: '4200', originalPrice: '5700', isActive: true },
        { id: '_p6', name: '𝐀𝐈 𝐟𝐨𝐫 𝐉𝐨𝐛 𝐒𝐞𝐚𝐫𝐜𝐡 + 𝐑𝐞𝐬𝐮𝐦𝐞 + 𝐋𝐢𝐧𝐤𝐞𝐝𝐈𝐧', image: 'https://static.topmate.io/kQeU9vbt2QonFqHvsZzBFk.png', desc: '𝐌𝐚𝐬𝐭𝐞𝐫𝐢𝐧𝐠 𝐉𝐨𝐛 𝐒𝐞𝐚𝐫𝐜𝐡: 𝐓𝐡𝐞 𝐔𝐥𝐭𝐢𝐦𝐚𝐭𝐞 𝐏𝐫𝐨𝐦𝐩𝐭 𝐆𝐮𝐢𝐝𝐞. (Includes 5 products).', price: '3255', originalPrice: '3546', isActive: true }
    ],
    testimonials: [
        { id: '_t1', name: 'Codi Saad', date: '27th Dec, 2025', rating: '5', text: '"Prashant gave me very practical very relevant use cases using Rovo and Jira automations to increase my effectiveness as a Scrum Master and helpful teachings I took back to my team as a manager. I would recommend this course to anyone who uses Jira and is interested in using AI to boost their effectiveness as a Scrum Master."' },
        { id: '_t2', name: 'Vivek Sharma', date: '24th Nov, 2025', rating: '5', text: '"I have gone through Prashant Verma recorded videos of Scrum Master Bootcamp. I would like to sincerely thank for an exceptional Scrum Master Bootcamp. The training was highly practical, with a clear focus on real-world application rather than just theory. I especially appreciated the integration of AI-driven approaches to Scrum..."' },
        { id: '_t3', name: 'Anuj Batta', date: '29th Oct, 2025', rating: '5', text: '"The Agentic AI Session and Workshop was an incredibly insightful and engaging experience. Prashant’s deep understanding of Agentic AI concepts simplified complex ideas."' },
        { id: '_t4', name: 'Ramesh Babu', date: '26th Oct, 2025', rating: '5', text: '"Prashant’s innovative approach to implementing AI-driven prompts in Jira and Copilot has significantly enhanced the daily workflows of scrum masters. Life made easy."' },
        { id: '_t5', name: 'Zuwee Ali', date: '30th Sep, 2025', rating: '5', text: '"The workshop on Generative and Agentic AI was so clearly put, well defined with great use cases thats relatable today\'s work environments. Prashant used various tools to expatriate foe example, using the Rovo in Jira. It was such an eye opener for majority of us especially with the hands-on experience."' },
        { id: '_t6', name: 'Manjukiran Shetty', date: '31st Mar, 2025', rating: '5', text: '"Thank you for an insightful Scrum workshop. The content was well-structured and relevant, with valuable discussions on Scrum events. The interactive exercises, helped reinforce key concepts. Prashant is knowledgeable and engaging, providing real-world examples that made the session practical."' },
        { id: '_t7', name: 'Manjunath Naik', date: '30th Sep, 2025', rating: '5', text: '"Attending the Generative AI & Agentic AI Workshop was an eye-opening experience. The sessions clearly explained the difference between creating with AI and empowering AI to act autonomously. I walked away with practical insights, real use cases, and a better understanding of how these technologies can transform the way we work."' },
        { id: '_t8', name: 'Surendra Mallidi', date: '26th Apr, 2025', rating: '5', text: '"Hi Prashant, I had a fantastic time discussing with you during the Jira & Confluence AI Webinar session! Your insights and expertise were invaluable, and I appreciated the interactive and engaging format. The session was indeed helpful and worth my time."' }
    ],
    faqs: []
};

let portfolioData = JSON.parse(JSON.stringify(INITIAL_PORTFOLIO_DATA));
let editingId = null;
let itemToDelete = null;
let deleteCategory = null;

// ----------------------------------------------------
// UI Initialization
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadData();
    setupEventListeners();
});

function checkAuth() {
    const isAuth = localStorage.getItem(AUTH_KEY);
    if (isAuth === 'true') {
        showDashboard();
    } else {
        document.getElementById('login-view').classList.remove('hidden');
        document.getElementById('dashboard-view').classList.add('hidden');
    }
}

function showDashboard() {
    document.getElementById('login-view').classList.add('hidden');
    document.getElementById('dashboard-view').classList.remove('hidden');
    renderAll();
}

// ----------------------------------------------------
// Data Management
// ----------------------------------------------------
function loadData() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
        try {
            const parsed = JSON.parse(data);
            if (!parsed.version || parsed.version < 3) {
                saveData(); // Overwrite old data format to reflect new updates
            } else {
                // Ensure all keys exist
                portfolioData = {
                    version: parsed.version || 3,
                    hero: parsed.hero || INITIAL_PORTFOLIO_DATA.hero,
                    about: parsed.about || INITIAL_PORTFOLIO_DATA.about,
                    sessions: parsed.sessions || [],
                    workshops: parsed.workshops || [],
                    packages: parsed.packages || [],
                    testimonials: parsed.testimonials || [],
                    faqs: parsed.faqs || []
                };
            }
        } catch (e) {
            console.error('Failed to parse portfolio data', e);
        }
    } else {
        saveData(); // Save default
    }
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    updateDashboardStats();
}

function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}

// ----------------------------------------------------
// Render Engine
// ----------------------------------------------------
function renderAll() {
    updateDashboardStats();
    populateHeroForm();
    populateAboutForm();
    renderSessionsTable();
    renderWorkshopsTable();
    renderPackagesTable();
    renderTestimonialsTable();
    renderFaqsTable();
}

function updateDashboardStats() {
    document.getElementById('stat-total-sessions').textContent = portfolioData.sessions.length;
    document.getElementById('stat-total-workshops').textContent = portfolioData.workshops.length;
    document.getElementById('stat-total-packages').textContent = portfolioData.packages.length;
    document.getElementById('stat-total-reviews').textContent = portfolioData.testimonials.length;
}

// ----------------------------------------------------
// Hero & About Actions
// ----------------------------------------------------
function populateHeroForm() {
    const { hero } = portfolioData;
    document.getElementById('hero-title').value = hero.title || '';
    document.getElementById('hero-subtitle').value = hero.subtitle || '';
    document.getElementById('hero-tagline').value = hero.tagline || '';
    document.getElementById('hero-status').value = hero.status || '';
    document.getElementById('hero-cover').value = hero.coverImage || '';
    if (hero.coverImage) document.getElementById('hero-cover-preview').src = hero.coverImage;
}

document.getElementById('btn-save-hero').addEventListener('click', () => {
    portfolioData.hero = {
        title: document.getElementById('hero-title').value,
        subtitle: document.getElementById('hero-subtitle').value,
        tagline: document.getElementById('hero-tagline').value,
        status: document.getElementById('hero-status').value,
        coverImage: document.getElementById('hero-cover').value
    };
    document.getElementById('hero-cover-preview').src = portfolioData.hero.coverImage;
    saveData();
    showToast('Hero section updated successfully!');
});

function populateAboutForm() {
    const { about } = portfolioData;
    document.getElementById('about-desc').value = about.description || '';
    document.getElementById('about-skills').value = about.skills || '';
    document.getElementById('about-image').value = about.image || '';
    if (about.image) {
        document.getElementById('about-image-preview').src = about.image;
        document.getElementById('about-image-preview').classList.remove('hidden');
    } else {
        document.getElementById('about-image-preview').classList.add('hidden');
    }
}

document.getElementById('btn-save-about').addEventListener('click', () => {
    portfolioData.about = {
        description: document.getElementById('about-desc').value,
        skills: document.getElementById('about-skills').value,
        image: document.getElementById('about-image').value
    };
    if (portfolioData.about.image) {
        document.getElementById('about-image-preview').src = portfolioData.about.image;
        document.getElementById('about-image-preview').classList.remove('hidden');
    } else {
        document.getElementById('about-image-preview').classList.add('hidden');
    }
    saveData();
    showToast('About section updated successfully!');
});

// ----------------------------------------------------
// Sessions Table
// ----------------------------------------------------
function renderSessionsTable() {
    const tbody = document.getElementById('sessions-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (portfolioData.sessions.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><p>No sessions found.</p></td></tr>`;
        return;
    }

    portfolioData.sessions.forEach(sess => {
        const tr = document.createElement('tr');
        const img = sess.image ? `<img src="${sess.image}" width="40" height="40" style="object-fit:cover;border-radius:6px;"/>` : `<div style="width:40px;height:40px;background:#334155;border-radius:6px;display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-user-group text-muted"></i></div>`;
        const statusClass = sess.isActive ? 'active' : 'inactive';
        const priceText = parseFloat(sess.price) ? `₹${sess.price}` : 'Free';

        tr.innerHTML = `
            <td>${img}</td>
            <td><strong>${sess.title}</strong><br><small style="color:var(--text-muted)">${sess.tags}</small></td>
            <td>${sess.time}</td>
            <td>${priceText}</td>
            <td><span class="status-badge ${statusClass}">${sess.isActive ? 'Active' : 'Inactive'}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon-edit" onclick="editSession('${sess.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-icon-delete" onclick="promptDelete('sessions', '${sess.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ----------------------------------------------------
// Workshops Table
// ----------------------------------------------------
function renderWorkshopsTable() {
    const tbody = document.getElementById('workshops-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (portfolioData.workshops.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><p>No products found.</p></td></tr>`;
        return;
    }

    portfolioData.workshops.forEach(ws => {
        const tr = document.createElement('tr');
        const img = ws.image ? `<img src="${ws.image}" width="40" height="40" style="object-fit:cover;border-radius:6px;"/>` : `<div style="width:40px;height:40px;background:#334155;border-radius:6px;"></div>`;
        const statusClass = ws.isActive ? 'active' : 'inactive';
        const priceText = parseFloat(ws.price) ? `₹${ws.price}` : 'Free';

        tr.innerHTML = `
            <td>${img}</td>
            <td><strong>${ws.title}</strong><br><small style="color:var(--text-muted)">${ws.tags}</small></td>
            <td>${ws.date} ${ws.time}</td>
            <td>${priceText}</td>
            <td><span class="status-badge ${statusClass}">${ws.isActive ? 'Active' : 'Inactive'}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon-edit" onclick="editWorkshop('${ws.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-icon-delete" onclick="promptDelete('workshops', '${ws.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ----------------------------------------------------
// Packages Table
// ----------------------------------------------------
function renderPackagesTable() {
    const tbody = document.getElementById('packages-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (portfolioData.packages.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="empty-state"><p>No packages found.</p></td></tr>`;
        return;
    }

    portfolioData.packages.forEach(pkg => {
        const tr = document.createElement('tr');
        const img = pkg.image ? `<img src="${pkg.image}" width="40" height="40" style="object-fit:cover;border-radius:6px;"/>` : `<div style="width:40px;height:40px;background:#334155;border-radius:6px;"></div>`;
        const statusClass = pkg.isActive ? 'active' : 'inactive';

        tr.innerHTML = `
            <td>${img}</td>
            <td><strong>${pkg.name}</strong></td>
            <td>₹${pkg.price}</td>
            <td><span class="status-badge ${statusClass}">${pkg.isActive ? 'Active' : 'Inactive'}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon-edit" onclick="editPackage('${pkg.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-icon-delete" onclick="promptDelete('packages', '${pkg.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ----------------------------------------------------
// Testimonials Table
// ----------------------------------------------------
function renderTestimonialsTable() {
    const tbody = document.getElementById('testimonials-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (portfolioData.testimonials.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="empty-state"><p>No testimonials found.</p></td></tr>`;
        return;
    }

    portfolioData.testimonials.forEach(test => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${test.name}</strong></td>
            <td>${test.date}</td>
            <td style="max-width:250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${test.text}">${test.text}</td>
            <td>${test.rating} / 5</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon-delete" onclick="promptDelete('testimonials', '${test.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ----------------------------------------------------
// FAQs Table
// ----------------------------------------------------
function renderFaqsTable() {
    const tbody = document.getElementById('faqs-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (portfolioData.faqs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" class="empty-state"><p>No FAQs found.</p></td></tr>`;
        return;
    }

    portfolioData.faqs.forEach(faq => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${faq.question}</strong></td>
            <td style="max-width:300px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${faq.answer}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon-edit" onclick="editFaq('${faq.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-icon-delete" onclick="promptDelete('faqs', '${faq.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ----------------------------------------------------
// Submit Handlers
// ----------------------------------------------------
const sessForm = document.getElementById('session-form');
if (sessForm) sessForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const isEditing = !!document.getElementById('sess-id').value;
    const sess = {
        id: isEditing ? document.getElementById('sess-id').value : generateId(),
        title: document.getElementById('sess-title').value,
        image: document.getElementById('sess-image').value,
        shortDesc: document.getElementById('sess-short-desc').value,
        time: document.getElementById('sess-time').value,
        tags: document.getElementById('sess-tags').value,
        price: document.getElementById('sess-price').value,
        originalPrice: document.getElementById('sess-original-price').value,
        isActive: document.getElementById('sess-status').checked
    };

    if (isEditing) {
        const index = portfolioData.sessions.findIndex(s => s.id === sess.id);
        portfolioData.sessions[index] = sess;
    } else {
        portfolioData.sessions.push(sess);
    }

    saveData();
    renderSessionsTable();
    showToast(`Session ${isEditing ? 'updated' : 'created'}!`);
    switchTab('sessions-content', '1:1 Sessions');
});

const wsForm = document.getElementById('workshop-form');
if (wsForm) wsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const isEditing = !!document.getElementById('workshop-id').value;
    const ws = {
        id: isEditing ? document.getElementById('workshop-id').value : generateId(),
        title: document.getElementById('ws-title').value,
        image: document.getElementById('ws-image').value,
        shortDesc: document.getElementById('ws-short-desc').value,
        longDesc: document.getElementById('ws-long-desc').value,
        date: document.getElementById('ws-date').value,
        time: document.getElementById('ws-time').value,
        tags: document.getElementById('ws-tags').value,
        price: document.getElementById('ws-price').value,
        originalPrice: document.getElementById('ws-original-price').value,
        isActive: document.getElementById('ws-status').checked
    };

    if (isEditing) {
        const index = portfolioData.workshops.findIndex(w => w.id === ws.id);
        portfolioData.workshops[index] = ws;
    } else {
        portfolioData.workshops.push(ws);
    }

    saveData();
    renderWorkshopsTable();
    showToast(`Product ${isEditing ? 'updated' : 'created'}!`);
    switchTab('workshops-content', 'Workshops & Products');
});

const pkgForm = document.getElementById('package-form');
if (pkgForm) pkgForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const isEditing = !!document.getElementById('pkg-id').value;
    const pkg = {
        id: isEditing ? document.getElementById('pkg-id').value : generateId(),
        name: document.getElementById('pkg-name').value,
        image: document.getElementById('pkg-image').value,
        desc: document.getElementById('pkg-desc').value,
        price: document.getElementById('pkg-price').value,
        originalPrice: document.getElementById('pkg-original-price').value,
        isActive: document.getElementById('pkg-status').checked
    };

    if (isEditing) {
        const index = portfolioData.packages.findIndex(p => p.id === pkg.id);
        portfolioData.packages[index] = pkg;
    } else {
        portfolioData.packages.push(pkg);
    }

    saveData();
    renderPackagesTable();
    showToast(`Package ${isEditing ? 'updated' : 'created'}!`);
    switchTab('packages-content', 'Packages');
});

const faqForm = document.getElementById('faq-form');
if (faqForm) faqForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const isEditing = !!document.getElementById('faq-id').value;
    const f = {
        id: isEditing ? document.getElementById('faq-id').value : generateId(),
        question: document.getElementById('faq-question').value,
        answer: document.getElementById('faq-answer').value
    };

    if (isEditing) {
        const index = portfolioData.faqs.findIndex(x => x.id === f.id);
        portfolioData.faqs[index] = f;
    } else {
        portfolioData.faqs.push(f);
    }

    saveData();
    renderFaqsTable();
    showToast(`FAQ ${isEditing ? 'updated' : 'created'}!`);
    switchTab('faqs-content', 'FAQs');
});


// ----------------------------------------------------
// Global Editor Functions
// ----------------------------------------------------
window.editSession = function (id) {
    const s = portfolioData.sessions.find(x => x.id === id);
    if (!s) return;
    document.getElementById('sess-form-section-title').textContent = 'Edit Session';
    document.getElementById('sess-id').value = s.id;
    document.getElementById('sess-title').value = s.title;
    document.getElementById('sess-image').value = s.image;
    document.getElementById('sess-short-desc').value = s.shortDesc;
    document.getElementById('sess-time').value = s.time;
    document.getElementById('sess-tags').value = s.tags;
    document.getElementById('sess-price').value = s.price;
    document.getElementById('sess-original-price').value = s.originalPrice;
    document.getElementById('sess-status').checked = s.isActive;
    updateLabelStatus('sess-status', 'sess-status-label');
    switchTab('create-session-content', 'Edit Session');
};

window.editWorkshop = function (id) {
    const ws = portfolioData.workshops.find(w => w.id === id);
    if (!ws) return;
    document.getElementById('form-section-title').textContent = 'Edit Product';
    document.getElementById('workshop-id').value = ws.id;
    document.getElementById('ws-title').value = ws.title;
    document.getElementById('ws-image').value = ws.image;
    document.getElementById('ws-short-desc').value = ws.shortDesc;
    document.getElementById('ws-long-desc').value = ws.longDesc;
    document.getElementById('ws-date').value = ws.date;
    document.getElementById('ws-time').value = ws.time;
    document.getElementById('ws-tags').value = ws.tags;
    document.getElementById('ws-price').value = ws.price;
    document.getElementById('ws-original-price').value = ws.originalPrice;
    document.getElementById('ws-status').checked = ws.isActive;
    updateLabelStatus('ws-status', 'ws-status-label');
    switchTab('create-workshop-content', 'Edit Product');
};

window.editPackage = function (id) {
    const pkg = portfolioData.packages.find(p => p.id === id);
    if (!pkg) return;
    document.getElementById('pkg-form-section-title').textContent = 'Edit Package';
    document.getElementById('pkg-id').value = pkg.id;
    document.getElementById('pkg-name').value = pkg.name;
    document.getElementById('pkg-image').value = pkg.image;
    document.getElementById('pkg-desc').value = pkg.desc;
    document.getElementById('pkg-price').value = pkg.price;
    document.getElementById('pkg-original-price').value = pkg.originalPrice;
    document.getElementById('pkg-status').checked = pkg.isActive;
    updateLabelStatus('pkg-status', 'pkg-status-label');
    switchTab('create-package-content', 'Edit Package');
};

window.editFaq = function (id) {
    const f = portfolioData.faqs.find(t => t.id === id);
    if (!f) return;
    document.getElementById('faq-form-section-title').textContent = 'Edit FAQ';
    document.getElementById('faq-id').value = f.id;
    document.getElementById('faq-question').value = f.question;
    document.getElementById('faq-answer').value = f.answer;
    switchTab('create-faq-content', 'Edit FAQ');
};

// ----------------------------------------------------
// Deletion Handling
// ----------------------------------------------------
window.promptDelete = function (category, id) {
    deleteCategory = category;
    itemToDelete = id;
    document.getElementById('delete-modal').classList.remove('hidden');
};

document.getElementById('btn-confirm-delete').addEventListener('click', () => {
    if (deleteCategory && itemToDelete) {
        portfolioData[deleteCategory] = portfolioData[deleteCategory].filter(item => item.id !== itemToDelete);
        saveData();

        if (deleteCategory === 'sessions') renderSessionsTable();
        else if (deleteCategory === 'workshops') renderWorkshopsTable();
        else if (deleteCategory === 'packages') renderPackagesTable();
        else if (deleteCategory === 'testimonials') renderTestimonialsTable();
        else if (deleteCategory === 'faqs') renderFaqsTable();

        showToast('Item deleted successfully.');
    }
    cancelDelete();
});

document.getElementById('btn-cancel-delete').addEventListener('click', cancelDelete);

function cancelDelete() {
    deleteCategory = null;
    itemToDelete = null;
    document.getElementById('delete-modal').classList.add('hidden');
}

// ----------------------------------------------------
// Tab Navigation & Reset
// ----------------------------------------------------
window.switchTab = function (targetId, title) {
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.target === targetId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    document.querySelectorAll('.content-section').forEach(section => {
        if (section.id === targetId) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });

    document.getElementById('current-page-title').textContent = title;

    if (targetId === 'create-session-content' && !document.getElementById('sess-id').value) {
        document.getElementById('session-form').reset();
        document.getElementById('sess-status').checked = true;
        updateLabelStatus('sess-status', 'sess-status-label');
        document.getElementById('sess-form-section-title').textContent = 'Create Session';
        document.getElementById('sess-id').value = '';
    }
    if (targetId === 'create-workshop-content' && !document.getElementById('workshop-id').value) {
        document.getElementById('workshop-form').reset();
        document.getElementById('ws-status').checked = true;
        updateLabelStatus('ws-status', 'ws-status-label');
        document.getElementById('form-section-title').textContent = 'Create Product';
        document.getElementById('workshop-id').value = '';
    }
    if (targetId === 'create-package-content' && !document.getElementById('pkg-id').value) {
        document.getElementById('package-form').reset();
        document.getElementById('pkg-status').checked = true;
        updateLabelStatus('pkg-status', 'pkg-status-label');
        document.getElementById('pkg-form-section-title').textContent = 'Create Package';
        document.getElementById('pkg-id').value = '';
    }
    if (targetId === 'create-faq-content' && !document.getElementById('faq-id').value) {
        document.getElementById('faq-form').reset();
        document.getElementById('faq-form-section-title').textContent = 'Create FAQ';
        document.getElementById('faq-id').value = '';
    }
};

function updateLabelStatus(checkboxId, labelId) {
    const cb = document.getElementById(checkboxId);
    if (!cb) return;
    const label = document.getElementById(labelId);
    if (cb.checked) {
        label.textContent = 'Active';
        label.className = 'status-active';
    } else {
        label.textContent = 'Inactive';
        label.className = 'status-inactive';
    }
}

// ----------------------------------------------------
// Event Listeners
// ----------------------------------------------------
function setupEventListeners() {
    document.querySelectorAll('.nav-item[data-target]').forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.target === 'create-session-content') document.getElementById('sess-id').value = '';
            if (item.dataset.target === 'create-workshop-content') document.getElementById('workshop-id').value = '';
            if (item.dataset.target === 'create-package-content') document.getElementById('pkg-id').value = '';
            if (item.dataset.target === 'create-faq-content') document.getElementById('faq-id').value = '';

            switchTab(item.dataset.target, item.textContent.trim());
        });
    });

    const loginForm = document.getElementById('login-form');
    if (loginForm) loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value.trim();
        const pass = document.getElementById('password').value.trim();
        if (user === ADMIN_USER && pass === ADMIN_PASS) {
            localStorage.setItem(AUTH_KEY, 'true');
            document.getElementById('login-error').textContent = '';
            document.getElementById('username').value = '';
            document.getElementById('password').value = '';
            showDashboard();
            showToast('Login successful!');
        } else {
            document.getElementById('login-error').textContent = 'Invalid username or password.';
        }
    });

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => {
        localStorage.removeItem(AUTH_KEY);
        document.getElementById('dashboard-view').classList.add('hidden');
        document.getElementById('login-view').classList.remove('hidden');
        showToast('Logged out successfully.');
    });

    const sessCb = document.getElementById('sess-status');
    if (sessCb) sessCb.addEventListener('change', () => updateLabelStatus('sess-status', 'sess-status-label'));
    const wsCb = document.getElementById('ws-status');
    if (wsCb) wsCb.addEventListener('change', () => updateLabelStatus('ws-status', 'ws-status-label'));
    const pkgCb = document.getElementById('pkg-status');
    if (pkgCb) pkgCb.addEventListener('change', () => updateLabelStatus('pkg-status', 'pkg-status-label'));

    const modal = document.getElementById('delete-modal');
    if (modal) modal.addEventListener('click', (e) => {
        if (e.target === modal) cancelDelete();
    });
}

function showToast(message) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = message;
    t.classList.remove('hidden');
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => {
        t.classList.remove('show');
        setTimeout(() => t.classList.add('hidden'), 300);
    }, 3000);
}
