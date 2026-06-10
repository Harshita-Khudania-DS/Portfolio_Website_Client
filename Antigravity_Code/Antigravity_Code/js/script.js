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

/**
 * Interactive functionality for Creator Landing Page
 * Handles dynamic content rendering, theme toggling, and animations.
 */

document.addEventListener('DOMContentLoaded', () => {
    /* =====================================================================
       DYNAMIC DATA RENDERING from LocalStorage
       ===================================================================== */
    const STORAGE_KEY = 'portfolio_data';
    let portfolioData = null;

    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            portfolioData = JSON.parse(data);
            if (!portfolioData.version || portfolioData.version < 3) {
                portfolioData = null;
                localStorage.removeItem(STORAGE_KEY);
            }
        }

        if (!portfolioData) {
            portfolioData = JSON.parse(JSON.stringify(INITIAL_PORTFOLIO_DATA)); localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
        }
    } catch (e) {
        console.error('Failed to parse portfolio data', e);
    }

    if (portfolioData) {
        renderHero(portfolioData.hero);
        renderAbout(portfolioData.about);
        renderOfferings(portfolioData.sessions || [], portfolioData.workshops || [], portfolioData.packages || []);
        renderTestimonials(portfolioData.testimonials || []);
        renderFaqs(portfolioData.faqs || []);
    }

    function renderHero(hero) {
        if (!hero) return;
        document.getElementById('hero-title').textContent = hero.title;
        document.getElementById('hero-subtitle').innerHTML = hero.subtitle;
        document.getElementById('hero-tagline').textContent = hero.tagline;
        document.getElementById('hero-status').textContent = hero.status;
        if (hero.coverImage) document.getElementById('hero-cover').src = hero.coverImage;
    }

    function renderAbout(about) {
        if (!about || (!about.description && !about.skills)) return;
        const section = document.getElementById('about-section');
        if (section) {
            section.classList.remove('hidden');
        }

        const desc = document.getElementById('about-desc');
        if (desc) desc.textContent = about.description;

        const skillsContainer = document.getElementById('about-skills');
        if (skillsContainer) {
            skillsContainer.innerHTML = '';
            if (about.skills) {
                const skills = about.skills.split(',').map(s => s.trim());
                skills.forEach(skill => {
                    if (!skill) return;
                    const badge = document.createElement('span');
                    badge.style.cssText = 'background: rgba(99, 102, 241, 0.1); color: var(--text-main); padding: 4px 12px; border-radius: 20px; font-size: 0.85rem; border: 1px solid rgba(99, 102, 241, 0.3);';
                    badge.textContent = skill;
                    skillsContainer.appendChild(badge);
                });
            }
        }

        const imgEl = document.getElementById('about-img');
        const imgCon = document.getElementById('about-img-container');
        if (imgEl && imgCon) {
            if (about.image) {
                imgEl.src = about.image;
                imgCon.style.display = 'block';
            } else {
                imgCon.style.display = 'none';
            }
        }
    }

    function renderOfferings(sessions = [], workshops = [], packages = []) {
        const grid = document.getElementById('offerings-grid');
        const tabsContainer = document.getElementById('offerings-tabs');
        if (!grid) return;
        grid.innerHTML = '';

        const allTags = new Set();

        sessions.filter(s => s.isActive).forEach(s => {
            if (s.tags) s.tags.split(',').forEach(t => allTags.add(t.trim()));
        });
        workshops.filter(w => w.isActive).forEach(w => {
            if (w.tags) w.tags.split(',').forEach(t => allTags.add(t.trim()));
        });
        if (packages.some(p => p.isActive)) allTags.add('Package');

        if (tabsContainer) {
            // Keep the 'All' tab and append the rest
            tabsContainer.innerHTML = '<button class="btn btn-outline btn-sm tab-btn active" data-tab="all" style="border-radius: 20px;">All</button>';
            allTags.forEach(tag => {
                if (!tag) return;
                const btn = document.createElement('button');
                btn.className = 'btn btn-outline btn-sm tab-btn';
                btn.dataset.tab = tag;
                btn.style.borderRadius = '20px';
                btn.textContent = tag;
                tabsContainer.appendChild(btn);
            });
        }

        // Helper function for both Sessions and Workshops
        function createOfferingCard(ws) {
            const category = (ws.tags ? ws.tags.split(',')[0].trim() : 'Service');
            let priceHtml = ws.price ? `₹${ws.price}` : 'Free';
            if (ws.originalPrice && parseFloat(ws.originalPrice) > 0) {
                priceHtml += `<span class="original-price">₹${ws.originalPrice}</span>`;
            }
            if (ws.time) priceHtml += `<span class="muted" style="display:block; font-size:0.8rem; margin-top:2px;">${ws.date || ''} ${ws.time}</span>`;

            const hasImage = !!ws.image;
            const imgSrc = ws.image || '';

            const card = document.createElement('div');
            card.className = 'card item-card ' + (hasImage ? 'product-card' : 'service-card');
            card.dataset.category = category;
            if (ws.tags) card.dataset.categories = ws.tags;

            // Optional Icon logic when no image is provided
            let imgHtml = '';
            if (hasImage) {
                imgHtml = `<div class="product-img-wrapper" style="height: 180px;"><img src="${imgSrc}" style="width: 100%; height: 100%; object-fit: cover;"></div>`;
            } else {
                imgHtml = `<div class="card-icon gradient-bg" style="width:48px;height:48px;border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:1rem;background:var(--primary);color:white;"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div>`;
            }

            const wrapperClass = hasImage ? 'product-info' : 'card-content';

            card.innerHTML = `
                ${imgHtml}
                <div class="${wrapperClass}">
                    <h4>${ws.title}</h4>
                    <p>${ws.shortDesc || ''}</p>
                    <div class="card-footer" style="padding-top: 0.5rem; margin-top: auto;">
                        <span class="price" style="display:inline-block; font-size:1.1rem;">${priceHtml}</span>
                        <button class="btn ${hasImage ? 'btn-primary' : 'btn-outline'} btn-sm" style="border-radius: 20px;">Book</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        }

        sessions.filter(s => s.isActive).forEach(createOfferingCard);
        workshops.filter(w => w.isActive).forEach(createOfferingCard);

        packages.filter(p => p.isActive).forEach(pkg => {
            let priceHtml = pkg.price ? `₹${pkg.price}` : 'Free';
            if (pkg.originalPrice && parseFloat(pkg.originalPrice) > 0) {
                priceHtml += `<span class="original-price">₹${pkg.originalPrice}</span>`;
            }

            const imgSrc = pkg.image || 'https://via.placeholder.com/300x180?text=Package';

            const card = document.createElement('div');
            card.className = 'card product-card item-card';
            card.dataset.category = 'Package';
            card.dataset.categories = 'Package';

            card.innerHTML = `
                <div class="product-img-wrapper" style="height: 180px;">
                    <img src="${imgSrc}" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div class="product-info" style="border-top: 4px solid var(--primary);">
                    <h4>${pkg.name}</h4>
                    <p>${pkg.desc || ''}</p>
                    <div class="card-footer" style="padding-top: 0.5rem; margin-top:auto;">
                        <span class="price">${priceHtml}</span>
                        <button class="btn btn-primary btn-sm" style="border-radius: 20px;">Buy</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        setupTabs();
    }

    function renderTestimonials(testimonials = []) {
        const grid = document.getElementById('testimonials-grid');
        const section = document.getElementById('testimonials');
        if (!grid || !section) return;

        grid.innerHTML = '';

        if (testimonials.length === 0) {
            section.style.display = 'none';
            return;
        } else {
            section.style.display = 'block';
        }

        testimonials.forEach(test => {
            const starsInt = parseInt(test.rating) || 5;
            const starsStr = '★'.repeat(starsInt) + '☆'.repeat(5 - starsInt);

            const card = document.createElement('div');
            card.className = 'card testimonial-card';
            card.innerHTML = `
                <div class="stars">${starsStr} <span style="font-size: 0.9em; color:var(--text-main);">${starsInt}/5</span></div>
                <p class="review-text" style="font-size: 0.95rem;">${test.text}</p>
                <div class="reviewer">
                    <div class="reviewer-info" style="margin-left: 0;">
                        <strong>${test.name}</strong>
                        <span>${test.date}</span>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    function renderFaqs(faqs = []) {
        let faqSection = document.getElementById('faqs');

        if (faqs.length === 0) {
            if (faqSection) faqSection.style.display = 'none';
            return;
        }

        // Ensure FAQ section exists
        if (!faqSection) {
            faqSection = document.createElement('section');
            faqSection.id = 'faqs';
            faqSection.className = 'section container fade-in-up';
            faqSection.innerHTML = `
                <div class="section-header">
                    <h3 class="section-title">Frequently Asked Questions</h3>
                </div>
                <div class="faqs-grid" id="faqs-grid" style="display:flex; flex-direction:column; gap:16px;">
                </div>
            `;
            const main = document.querySelector('main');
            if (main) main.appendChild(faqSection);
        } else {
            faqSection.style.display = 'block';
        }

        const grid = document.getElementById('faqs-grid');
        if (!grid) return;
        grid.innerHTML = '';

        faqs.forEach(faq => {
            const card = document.createElement('div');
            card.style.cssText = 'background: var(--surface-bg); padding: 1.5rem; border-radius: 12px; border: 1px solid var(--border-color);';
            card.innerHTML = `
                <h4 style="margin-bottom: 0.5rem; font-size: 1.1rem; color: var(--text-main);">${faq.question}</h4>
                <p style="color: var(--text-muted); line-height: 1.6; font-size: 0.95rem;">${faq.answer}</p>
            `;
            grid.appendChild(card);
        });
    }


    /* =====================================================================
       THEME TOGGLER
       ===================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');
    const body = document.body;

    if (themeToggleBtn) {
        const savedTheme = localStorage.getItem('theme');

        if (savedTheme === 'light-theme') {
            body.classList.remove('dark-theme');
            moonIcon.classList.remove('hidden');
            sunIcon.classList.add('hidden');
        } else {
            body.classList.add('dark-theme');
            moonIcon.classList.add('hidden');
            sunIcon.classList.remove('hidden');
        }

        themeToggleBtn.addEventListener('click', () => {
            const isDarkMode = body.classList.contains('dark-theme');

            if (isDarkMode) {
                body.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light-theme');
                sunIcon.classList.add('hidden');
                moonIcon.classList.remove('hidden');
            } else {
                body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark-theme');
                moonIcon.classList.add('hidden');
                sunIcon.classList.remove('hidden');
            }
        });
    }

    /* =====================================================================
       SCROLL ANIMATIONS (Intersection Observer)
       ===================================================================== */
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const animateSections = document.querySelectorAll('.fade-in-up, .stagger-group');
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateSections.forEach(section => {
        observer.observe(section);
    });

    /* =====================================================================
       OFFERINGS TAB FILTERING
       ===================================================================== */
    function setupTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const items = document.querySelectorAll('.item-card');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(t => t.classList.remove('active'));
                btn.classList.add('active');

                const selectedTab = btn.getAttribute('data-tab');

                items.forEach(item => {
                    const categories = item.getAttribute('data-categories') || item.getAttribute('data-category');
                    if (categories) {
                        if (selectedTab === 'all' || categories.includes(selectedTab)) {
                            item.style.display = 'flex';
                        } else {
                            item.style.display = 'none';
                        }
                    } else {
                        item.style.display = selectedTab === 'all' ? 'flex' : 'none';
                    }
                });
            });
        });
    }
    setupTabs();

    /* =====================================================================
       SMOOTH SCROLLING NAV LINKS
       ===================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                const headerOffset = 80;
                const elementPosition = targetEl.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
