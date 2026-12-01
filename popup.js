// ─────────────────────────────────────────────
// Cities DB
// ─────────────────────────────────────────────
const DB = [
  { id:'il',      flag:'🇮🇱', he:'ישראל',          en:'Israel',          country:'ישראל',           tz:'Asia/Jerusalem', cen:'Israel' },
  { id:'dubai',   flag:'🇦🇪', he:'דובאי',           en:'Dubai',           country:'איחוד האמירויות', tz:'Asia/Dubai', cen:'UAE' },
  { id:'riyadh',  flag:'🇸🇦', he:'ריאד',            en:'Riyadh',          country:'ערב הסעודית',     tz:'Asia/Riyadh', cen:'Saudi Arabia' },
  { id:'cairo',   flag:'🇪🇬', he:'קהיר',            en:'Cairo',           country:'מצרים',           tz:'Africa/Cairo', cen:'Egypt' },
  { id:'istanbul',flag:'🇹🇷', he:'איסטנבול',        en:'Istanbul',        country:'טורקיה',          tz:'Europe/Istanbul', cen:'Turkey' },
  { id:'amman',   flag:'🇯🇴', he:'עמאן',            en:'Amman',           country:'ירדן',            tz:'Asia/Amman', cen:'Jordan' },
  { id:'beirut',  flag:'🇱🇧', he:'ביירות',          en:'Beirut',          country:'לבנון',           tz:'Asia/Beirut', cen:'Lebanon' },
  { id:'nicosia', flag:'🇨🇾', he:'ניקוסיה',         en:'Nicosia',         country:'קפריסין',         tz:'Asia/Nicosia', cen:'Cyprus' },
  { id:'tehran',  flag:'🇮🇷', he:'טהרן',            en:'Tehran',          country:'איראן',           tz:'Asia/Tehran', cen:'Iran' },
  { id:'abudhabi', flag:'🇦🇪', he:'אבו דאבי',       en:'Abu Dhabi',      country:'איחוד האמירויות', tz:'Asia/Dubai', cen:'UAE' },
  { id:'jeddah', flag:'🇸🇦', he:'ג\'דה',          en:'Jeddah',         country:'ערב הסעודית',    tz:'Asia/Riyadh', cen:'Saudi Arabia' },
  { id:'doha',  flag:'🇶🇦', he:'דוחה',           en:'Doha',           country:'קטאר',           tz:'Asia/Qatar', cen:'Qatar' },
  { id:'kuwait', flag:'🇰🇼', he:'כווית',          en:'Kuwait City',    country:'כווית',          tz:'Asia/Kuwait', cen:'Kuwait' },
  { id:'manama', flag:'🇧🇭', he:'מנאמה',          en:'Manama',         country:'בחריין',         tz:'Asia/Bahrain', cen:'Bahrain' },
  { id:'muscat', flag:'🇴🇲', he:'מסקט',           en:'Muscat',         country:'עומאן',          tz:'Asia/Muscat', cen:'Oman' },
  { id:'baghdad', flag:'🇮🇶', he:'בגדאד',          en:'Baghdad',        country:'עיראק',          tz:'Asia/Baghdad', cen:'Iraq' },
  { id:'damascus', flag:'🇸🇾', he:'דמשק',           en:'Damascus',       country:'סוריה',          tz:'Asia/Damascus', cen:'Syria' },
  { id:'ankara', flag:'🇹🇷', he:'אנקרה',          en:'Ankara',         country:'טורקיה',         tz:'Europe/Istanbul', cen:'Turkey' },
  { id:'tbilisi', flag:'🇬🇪', he:'טביליסי',        en:'Tbilisi',        country:'גאורגיה',        tz:'Asia/Tbilisi', cen:'Georgia' },
  { id:'yerevan', flag:'🇦🇲', he:'ירוואן',         en:'Yerevan',        country:'ארמניה',         tz:'Asia/Yerevan', cen:'Armenia' },
  { id:'baku',  flag:'🇦🇿', he:'באקו',           en:'Baku',           country:'אזרבייג\'ן',     tz:'Asia/Baku', cen:'Azerbaijan' },
  { id:'tashkent', flag:'🇺🇿', he:'טשקנט',          en:'Tashkent',       country:'אוזבקיסטן',      tz:'Asia/Tashkent', cen:'Uzbekistan' },
  { id:'almaty', flag:'🇰🇿', he:'אלמטי',          en:'Almaty',         country:'קזחסטן',         tz:'Asia/Almaty', cen:'Kazakhstan' },
  { id:'kabul', flag:'🇦🇫', he:'קאבול',          en:'Kabul',          country:'אפגניסטן',       tz:'Asia/Kabul', cen:'Afghanistan' },
  { id:'karachi', flag:'🇵🇰', he:'קראצ\'י',        en:'Karachi',        country:'פקיסטן',         tz:'Asia/Karachi', cen:'Pakistan' },

  { id:'nyc',     flag:'🇺🇸', he:'ניו יורק',        en:'New York',        country:'ארה"ב',           tz:'America/New_York', cen:'USA' },
  { id:'la',      flag:'🇺🇸', he:'לוס אנג\'לס',    en:'Los Angeles',     country:'ארה"ב',           tz:'America/Los_Angeles', cen:'USA' },
  { id:'chicago', flag:'🇺🇸', he:'שיקגו',           en:'Chicago',         country:'ארה"ב',           tz:'America/Chicago', cen:'USA' },
  { id:'miami',   flag:'🇺🇸', he:'מיאמי',           en:'Miami',           country:'ארה"ב',           tz:'America/New_York', cen:'USA' },
  { id:'sf',      flag:'🇺🇸', he:'סן פרנסיסקו',    en:'San Francisco',   country:'ארה"ב',           tz:'America/Los_Angeles', cen:'USA' },
  { id:'seattle', flag:'🇺🇸', he:'סיאטל',           en:'Seattle',         country:'ארה"ב',           tz:'America/Los_Angeles', cen:'USA' },
  { id:'dallas',  flag:'🇺🇸', he:'דאלאס',           en:'Dallas',          country:'ארה"ב',           tz:'America/Chicago', cen:'USA' },
  { id:'denver',  flag:'🇺🇸', he:'דנבר',            en:'Denver',          country:'ארה"ב',           tz:'America/Denver', cen:'USA' },
  { id:'montreal',flag:'🇨🇦', he:'מונטריאול',       en:'Montreal',        country:'קנדה',            tz:'America/Toronto', cen:'Canada' },
  { id:'toronto', flag:'🇨🇦', he:'טורונטו',         en:'Toronto',         country:'קנדה',            tz:'America/Toronto', cen:'Canada' },
  { id:'vancouver',flag:'🇨🇦',he:'ונקובר',          en:'Vancouver',       country:'קנדה',            tz:'America/Vancouver', cen:'Canada' },
  { id:'calgary', flag:'🇨🇦', he:'קלגרי',           en:'Calgary',         country:'קנדה',            tz:'America/Edmonton', cen:'Canada' },
  { id:'mexico',  flag:'🇲🇽', he:'מקסיקו סיטי',    en:'Mexico City',     country:'מקסיקו',          tz:'America/Mexico_City', cen:'Mexico' },
  { id:'boston', flag:'🇺🇸', he:'בוסטון',         en:'Boston',         country:'ארה"ב',          tz:'America/New_York', cen:'USA' },
  { id:'washington', flag:'🇺🇸', he:'וושינגטון',      en:'Washington DC',  country:'ארה"ב',          tz:'America/New_York', cen:'USA' },
  { id:'atlanta', flag:'🇺🇸', he:'אטלנטה',         en:'Atlanta',        country:'ארה"ב',          tz:'America/New_York', cen:'USA' },
  { id:'houston', flag:'🇺🇸', he:'יוסטון',         en:'Houston',        country:'ארה"ב',          tz:'America/Chicago', cen:'USA' },
  { id:'phoenix', flag:'🇺🇸', he:'פיניקס',         en:'Phoenix',        country:'ארה"ב',          tz:'America/Phoenix', cen:'USA' },
  { id:'lasvegas', flag:'🇺🇸', he:'לאס וגאס',       en:'Las Vegas',      country:'ארה"ב',          tz:'America/Los_Angeles', cen:'USA' },
  { id:'anchorage', flag:'🇺🇸', he:'אנקורג\'',       en:'Anchorage',      country:'ארה"ב',          tz:'America/Anchorage', cen:'USA' },
  { id:'honolulu', flag:'🇺🇸', he:'הונולולו',       en:'Honolulu',       country:'ארה"ב',          tz:'Pacific/Honolulu', cen:'USA' },
  { id:'halifax', flag:'🇨🇦', he:'הליפקס',         en:'Halifax',        country:'קנדה',           tz:'America/Halifax', cen:'Canada' },
  { id:'guadalajara', flag:'🇲🇽', he:'גוודלחרה',       en:'Guadalajara',    country:'מקסיקו',         tz:'America/Mexico_City', cen:'Mexico' },
  { id:'cancun', flag:'🇲🇽', he:'קנקון',          en:'Cancún',         country:'מקסיקו',         tz:'America/Cancun', cen:'Mexico' },
  { id:'guatemala', flag:'🇬🇹', he:'גואטמלה סיטי',   en:'Guatemala City', country:'גואטמלה',        tz:'America/Guatemala', cen:'Guatemala' },
  { id:'sanjose-cr', flag:'🇨🇷', he:'סן חוסה',        en:'San José',       country:'קוסטה ריקה',     tz:'America/Costa_Rica', cen:'Costa Rica' },
  { id:'panama', flag:'🇵🇦', he:'פנמה סיטי',      en:'Panama City',    country:'פנמה',           tz:'America/Panama', cen:'Panama' },
  { id:'havana', flag:'🇨🇺', he:'הוואנה',         en:'Havana',         country:'קובה',           tz:'America/Havana', cen:'Cuba' },
  { id:'santodomingo', flag:'🇩🇴', he:'סנטו דומינגו',   en:'Santo Domingo',  country:'הרפובליקה הדומיניקנית', tz:'America/Santo_Domingo', cen:'Dominican Republic' },
  { id:'kingston', flag:'🇯🇲', he:'קינגסטון',       en:'Kingston',       country:'ג\'מייקה',       tz:'America/Jamaica', cen:'Jamaica' },
  { id:'sanjuan', flag:'🇵🇷', he:'סן חואן',        en:'San Juan',       country:'פוארטו ריקו',    tz:'America/Puerto_Rico', cen:'Puerto Rico' },

  { id:'sao-paulo',flag:'🇧🇷',he:'סאו פאולו',       en:'São Paulo',       country:'ברזיל',           tz:'America/Sao_Paulo', cen:'Brazil' },
  { id:'rio',     flag:'🇧🇷', he:'ריו',             en:'Rio de Janeiro',  country:'ברזיל',           tz:'America/Sao_Paulo', cen:'Brazil' },
  { id:'buenos',  flag:'🇦🇷', he:'בואנוס איירס',    en:'Buenos Aires',    country:'ארגנטינה',        tz:'America/Argentina/Buenos_Aires', cen:'Argentina' },
  { id:'rosario', flag:'🇦🇷', he:'רוסריו',          en:'Rosario',         country:'ארגנטינה',        tz:'America/Argentina/Buenos_Aires', cen:'Argentina' },
  { id:'mendoza', flag:'🇦🇷', he:'מנדוסה',          en:'Mendoza',         country:'ארגנטינה',        tz:'America/Argentina/Mendoza', cen:'Argentina' },
  { id:'bogota',  flag:'🇨🇴', he:'בוגוטה',          en:'Bogotá',          country:'קולומביה',        tz:'America/Bogota', cen:'Colombia' },
  { id:'lima',    flag:'🇵🇪', he:'לימה',            en:'Lima',            country:'פרו',             tz:'America/Lima', cen:'Peru' },
  { id:'santiago',flag:'🇨🇱', he:'סנטיאגו',         en:'Santiago',        country:'צ\'ילה',          tz:'America/Santiago', cen:'Chile' },
  { id:'caracas', flag:'🇻🇪', he:'קראקס',           en:'Caracas',         country:'ונצואלה',         tz:'America/Caracas', cen:'Venezuela' },
  { id:'montevideo',flag:'🇺🇾',he:'מונטווידאו',     en:'Montevideo',      country:'אורוגוואי',       tz:'America/Montevideo', cen:'Uruguay' },
  { id:'medellin', flag:'🇨🇴', he:'מדיין',          en:'Medellín',       country:'קולומביה',       tz:'America/Bogota', cen:'Colombia' },
  { id:'quito', flag:'🇪🇨', he:'קיטו',           en:'Quito',          country:'אקוודור',        tz:'America/Guayaquil', cen:'Ecuador' },
  { id:'lapaz', flag:'🇧🇴', he:'לה פאס',         en:'La Paz',         country:'בוליביה',        tz:'America/La_Paz', cen:'Bolivia' },
  { id:'asuncion', flag:'🇵🇾', he:'אסונסיון',       en:'Asunción',       country:'פרגוואי',        tz:'America/Asuncion', cen:'Paraguay' },

  { id:'london',  flag:'🇬🇧', he:'לונדון',          en:'London',          country:'בריטניה',         tz:'Europe/London', cen:'United Kingdom' },
  { id:'paris',   flag:'🇫🇷', he:'פריז',            en:'Paris',           country:'צרפת',            tz:'Europe/Paris', cen:'France' },
  { id:'berlin',  flag:'🇩🇪', he:'ברלין',           en:'Berlin',          country:'גרמניה',          tz:'Europe/Berlin', cen:'Germany' },
  { id:'amsterdam',flag:'🇳🇱',he:'אמסטרדם',         en:'Amsterdam',       country:'הולנד',           tz:'Europe/Amsterdam', cen:'Netherlands' },
  { id:'rome',    flag:'🇮🇹', he:'רומא',            en:'Rome',            country:'איטליה',          tz:'Europe/Rome', cen:'Italy' },
  { id:'madrid',  flag:'🇪🇸', he:'מדריד',           en:'Madrid',          country:'ספרד',            tz:'Europe/Madrid', cen:'Spain' },
  { id:'barcelona',flag:'🇪🇸',he:'ברצלונה',         en:'Barcelona',       country:'ספרד',            tz:'Europe/Madrid', cen:'Spain' },
  { id:'moscow',  flag:'🇷🇺', he:'מוסקבה',          en:'Moscow',          country:'רוסיה',           tz:'Europe/Moscow', cen:'Russia' },
  { id:'stockholm',flag:'🇸🇪',he:'סטוקהולם',        en:'Stockholm',       country:'שוודיה',          tz:'Europe/Stockholm', cen:'Sweden' },
  { id:'zurich',  flag:'🇨🇭', he:'ציריך',           en:'Zurich',          country:'שוויץ',           tz:'Europe/Zurich', cen:'Switzerland' },
  { id:'warsaw',  flag:'🇵🇱', he:'ורשה',            en:'Warsaw',          country:'פולין',           tz:'Europe/Warsaw', cen:'Poland' },
  { id:'vienna',  flag:'🇦🇹', he:'וינה',            en:'Vienna',          country:'אוסטריה',         tz:'Europe/Vienna', cen:'Austria' },
  { id:'prague',  flag:'🇨🇿', he:'פראג',            en:'Prague',          country:'צ\'כיה',          tz:'Europe/Prague', cen:'Czech Republic' },
  { id:'brussels',flag:'🇧🇪', he:'בריסל',           en:'Brussels',        country:'בלגיה',           tz:'Europe/Brussels', cen:'Belgium' },
  { id:'lisbon',  flag:'🇵🇹', he:'ליסבון',          en:'Lisbon',          country:'פורטוגל',         tz:'Europe/Lisbon', cen:'Portugal' },
  { id:'athens',  flag:'🇬🇷', he:'אתונה',           en:'Athens',          country:'יוון',            tz:'Europe/Athens', cen:'Greece' },
  { id:'helsinki',flag:'🇫🇮', he:'הלסינקי',         en:'Helsinki',        country:'פינלנד',          tz:'Europe/Helsinki', cen:'Finland' },
  { id:'dublin', flag:'🇮🇪', he:'דבלין',          en:'Dublin',         country:'אירלנד',         tz:'Europe/Dublin', cen:'Ireland' },
  { id:'manchester', flag:'🇬🇧', he:'מנצ\'סטר',       en:'Manchester',     country:'בריטניה',        tz:'Europe/London', cen:'United Kingdom' },
  { id:'edinburgh', flag:'🇬🇧', he:'אדינבורו',       en:'Edinburgh',      country:'בריטניה',        tz:'Europe/London', cen:'United Kingdom' },
  { id:'munich', flag:'🇩🇪', he:'מינכן',          en:'Munich',         country:'גרמניה',         tz:'Europe/Berlin', cen:'Germany' },
  { id:'frankfurt', flag:'🇩🇪', he:'פרנקפורט',       en:'Frankfurt',      country:'גרמניה',         tz:'Europe/Berlin', cen:'Germany' },
  { id:'milan', flag:'🇮🇹', he:'מילאנו',         en:'Milan',          country:'איטליה',         tz:'Europe/Rome', cen:'Italy' },
  { id:'geneva', flag:'🇨🇭', he:'ז\'נבה',         en:'Geneva',         country:'שוויץ',          tz:'Europe/Zurich', cen:'Switzerland' },
  { id:'luxembourg', flag:'🇱🇺', he:'לוקסמבורג',      en:'Luxembourg',     country:'לוקסמבורג',      tz:'Europe/Luxembourg', cen:'Luxembourg' },
  { id:'copenhagen', flag:'🇩🇰', he:'קופנהגן',        en:'Copenhagen',     country:'דנמרק',          tz:'Europe/Copenhagen', cen:'Denmark' },
  { id:'oslo',  flag:'🇳🇴', he:'אוסלו',          en:'Oslo',           country:'נורווגיה',       tz:'Europe/Oslo', cen:'Norway' },
  { id:'reykjavik', flag:'🇮🇸', he:'רייקיאוויק',     en:'Reykjavik',      country:'איסלנד',         tz:'Atlantic/Reykjavik', cen:'Iceland' },
  { id:'budapest', flag:'🇭🇺', he:'בודפשט',         en:'Budapest',       country:'הונגריה',        tz:'Europe/Budapest', cen:'Hungary' },
  { id:'bratislava', flag:'🇸🇰', he:'ברטיסלבה',       en:'Bratislava',     country:'סלובקיה',        tz:'Europe/Bratislava', cen:'Slovakia' },
  { id:'bucharest', flag:'🇷🇴', he:'בוקרשט',         en:'Bucharest',      country:'רומניה',         tz:'Europe/Bucharest', cen:'Romania' },
  { id:'sofia', flag:'🇧🇬', he:'סופיה',          en:'Sofia',          country:'בולגריה',        tz:'Europe/Sofia', cen:'Bulgaria' },
  { id:'belgrade', flag:'🇷🇸', he:'בלגרד',          en:'Belgrade',       country:'סרביה',          tz:'Europe/Belgrade', cen:'Serbia' },
  { id:'zagreb', flag:'🇭🇷', he:'זאגרב',          en:'Zagreb',         country:'קרואטיה',        tz:'Europe/Zagreb', cen:'Croatia' },
  { id:'ljubljana', flag:'🇸🇮', he:'לובליאנה',       en:'Ljubljana',      country:'סלובניה',        tz:'Europe/Ljubljana', cen:'Slovenia' },
  { id:'sarajevo', flag:'🇧🇦', he:'סרייבו',         en:'Sarajevo',       country:'בוסניה והרצגובינה', tz:'Europe/Sarajevo', cen:'Bosnia and Herzegovina' },
  { id:'skopje', flag:'🇲🇰', he:'סקופיה',         en:'Skopje',         country:'צפון מקדוניה',   tz:'Europe/Skopje', cen:'North Macedonia' },
  { id:'tirana', flag:'🇦🇱', he:'טירנה',          en:'Tirana',         country:'אלבניה',         tz:'Europe/Tirane', cen:'Albania' },
  { id:'valletta', flag:'🇲🇹', he:'ולטה',           en:'Valletta',       country:'מלטה',           tz:'Europe/Malta', cen:'Malta' },
  { id:'kyiv',  flag:'🇺🇦', he:'קייב',           en:'Kyiv',           country:'אוקראינה',       tz:'Europe/Kiev', cen:'Ukraine' },
  { id:'chisinau', flag:'🇲🇩', he:'קישינב',         en:'Chisinau',       country:'מולדובה',        tz:'Europe/Chisinau', cen:'Moldova' },
  { id:'minsk', flag:'🇧🇾', he:'מינסק',          en:'Minsk',          country:'בלארוס',         tz:'Europe/Minsk', cen:'Belarus' },
  { id:'vilnius', flag:'🇱🇹', he:'וילנה',          en:'Vilnius',        country:'ליטא',           tz:'Europe/Vilnius', cen:'Lithuania' },
  { id:'riga',  flag:'🇱🇻', he:'ריגה',           en:'Riga',           country:'לטביה',          tz:'Europe/Riga', cen:'Latvia' },
  { id:'tallinn', flag:'🇪🇪', he:'טאלין',          en:'Tallinn',        country:'אסטוניה',        tz:'Europe/Tallinn', cen:'Estonia' },
  { id:'stpetersburg', flag:'🇷🇺', he:'סנט פטרבורג',    en:'Saint Petersburg', country:'רוסיה',          tz:'Europe/Moscow', cen:'Russia' },

  { id:'beijing', flag:'🇨🇳', he:'בייג\'ינג',       en:'Beijing',         country:'סין',             tz:'Asia/Shanghai', cen:'China' },
  { id:'shanghai',flag:'🇨🇳', he:'שנגחאי',          en:'Shanghai',        country:'סין',             tz:'Asia/Shanghai', cen:'China' },
  { id:'tokyo',   flag:'🇯🇵', he:'טוקיו',           en:'Tokyo',           country:'יפן',             tz:'Asia/Tokyo', cen:'Japan' },
  { id:'seoul',   flag:'🇰🇷', he:'סיאול',           en:'Seoul',           country:'קוריאה',          tz:'Asia/Seoul', cen:'South Korea' },
  { id:'singapore',flag:'🇸🇬',he:'סינגפור',         en:'Singapore',       country:'סינגפור',         tz:'Asia/Singapore', cen:'Singapore' },
  { id:'mumbai',  flag:'🇮🇳', he:'מומבאי',          en:'Mumbai',          country:'הודו',            tz:'Asia/Kolkata', cen:'India' },
  { id:'delhi',   flag:'🇮🇳', he:'דלהי',            en:'Delhi',           country:'הודו',            tz:'Asia/Kolkata', cen:'India' },
  { id:'bangkok', flag:'🇹🇭', he:'בנגקוק',          en:'Bangkok',         country:'תאילנד',          tz:'Asia/Bangkok', cen:'Thailand' },
  { id:'hongkong',flag:'🇭🇰', he:'הונג קונג',       en:'Hong Kong',       country:'הונג קונג',       tz:'Asia/Hong_Kong', cen:'Hong Kong' },
  { id:'taipei',  flag:'🇹🇼', he:'טאיפיי',          en:'Taipei',          country:'טאיוואן',         tz:'Asia/Taipei', cen:'Taiwan' },
  { id:'kuala',   flag:'🇲🇾', he:'קואלה לומפור',    en:'Kuala Lumpur',    country:'מלזיה',           tz:'Asia/Kuala_Lumpur', cen:'Malaysia' },
  { id:'jakarta', flag:'🇮🇩', he:'ג\'קרטה',         en:'Jakarta',         country:'אינדונזיה',       tz:'Asia/Jakarta', cen:'Indonesia' },
  { id:'bangalore', flag:'🇮🇳', he:'בנגלור',         en:'Bangalore',      country:'הודו',           tz:'Asia/Kolkata', cen:'India' },
  { id:'dhaka', flag:'🇧🇩', he:'דאקה',           en:'Dhaka',          country:'בנגלדש',         tz:'Asia/Dhaka', cen:'Bangladesh' },
  { id:'colombo', flag:'🇱🇰', he:'קולומבו',        en:'Colombo',        country:'סרי לנקה',       tz:'Asia/Colombo', cen:'Sri Lanka' },
  { id:'kathmandu', flag:'🇳🇵', he:'קטמנדו',         en:'Kathmandu',      country:'נפאל',           tz:'Asia/Kathmandu', cen:'Nepal' },
  { id:'male',  flag:'🇲🇻', he:'מאלה',           en:'Malé',           country:'האיים המלדיביים', tz:'Indian/Maldives', cen:'Maldives' },
  { id:'yangon', flag:'🇲🇲', he:'יאנגון',         en:'Yangon',         country:'מיאנמר',         tz:'Asia/Yangon', cen:'Myanmar' },
  { id:'hanoi', flag:'🇻🇳', he:'האנוי',          en:'Hanoi',          country:'וייטנאם',        tz:'Asia/Ho_Chi_Minh', cen:'Vietnam' },
  { id:'hcmc',  flag:'🇻🇳', he:'הו צ\'י מין סיטי', en:'Ho Chi Minh City', country:'וייטנאם',        tz:'Asia/Ho_Chi_Minh', cen:'Vietnam' },
  { id:'phnompenh', flag:'🇰🇭', he:'פנום פן',        en:'Phnom Penh',     country:'קמבודיה',        tz:'Asia/Phnom_Penh', cen:'Cambodia' },
  { id:'manila', flag:'🇵🇭', he:'מנילה',          en:'Manila',         country:'הפיליפינים',     tz:'Asia/Manila', cen:'Philippines' },
  { id:'bali',  flag:'🇮🇩', he:'באלי',           en:'Bali',           country:'אינדונזיה',      tz:'Asia/Makassar', cen:'Indonesia' },
  { id:'shenzhen', flag:'🇨🇳', he:'שנזן',           en:'Shenzhen',       country:'סין',            tz:'Asia/Shanghai', cen:'China' },
  { id:'osaka', flag:'🇯🇵', he:'אוסקה',          en:'Osaka',          country:'יפן',            tz:'Asia/Tokyo', cen:'Japan' },
  { id:'ulaanbaatar', flag:'🇲🇳', he:'אולן בטור',      en:'Ulaanbaatar',    country:'מונגוליה',       tz:'Asia/Ulaanbaatar', cen:'Mongolia' },
  { id:'sydney',  flag:'🇦🇺', he:'סידני',           en:'Sydney',          country:'אוסטרליה',        tz:'Australia/Sydney', cen:'Australia' },
  { id:'melbourne',flag:'🇦🇺',he:'מלבורן',          en:'Melbourne',       country:'אוסטרליה',        tz:'Australia/Melbourne', cen:'Australia' },
  { id:'auckland',flag:'🇳🇿', he:'אוקלנד',          en:'Auckland',        country:'ניו זילנד',       tz:'Pacific/Auckland', cen:'New Zealand' },
  { id:'brisbane', flag:'🇦🇺', he:'בריסביין',       en:'Brisbane',       country:'אוסטרליה',       tz:'Australia/Brisbane', cen:'Australia' },
  { id:'perth', flag:'🇦🇺', he:'פרת\'',          en:'Perth',          country:'אוסטרליה',       tz:'Australia/Perth', cen:'Australia' },
  { id:'adelaide', flag:'🇦🇺', he:'אדלייד',         en:'Adelaide',       country:'אוסטרליה',       tz:'Australia/Adelaide', cen:'Australia' },
  { id:'wellington', flag:'🇳🇿', he:'ולינגטון',       en:'Wellington',     country:'ניו זילנד',      tz:'Pacific/Auckland', cen:'New Zealand' },
  { id:'suva',  flag:'🇫🇯', he:'סובה',           en:'Suva',           country:'פיג\'י',         tz:'Pacific/Fiji', cen:'Fiji' },

  { id:'johannesburg',flag:'🇿🇦',he:'יוהנסבורג',   en:'Johannesburg',    country:'דרום אפריקה',     tz:'Africa/Johannesburg', cen:'South Africa' },
  { id:'lagos',   flag:'🇳🇬', he:'לאגוס',           en:'Lagos',           country:'ניגריה',          tz:'Africa/Lagos', cen:'Nigeria' },
  { id:'nairobi', flag:'🇰🇪', he:'נאירובי',         en:'Nairobi',         country:'קניה',            tz:'Africa/Nairobi', cen:'Kenya' },
  { id:'casablanca',flag:'🇲🇦',he:'קזבלנקה',        en:'Casablanca',      country:'מרוקו',           tz:'Africa/Casablanca', cen:'Morocco' },
  { id:'accra',   flag:'🇬🇭', he:'אקרה',            en:'Accra',           country:'גאנה',            tz:'Africa/Accra', cen:'Ghana' },
  { id:'capetown', flag:'🇿🇦', he:'קייפטאון',       en:'Cape Town',      country:'דרום אפריקה',    tz:'Africa/Johannesburg', cen:'South Africa' },
  { id:'tunis', flag:'🇹🇳', he:'תוניס',          en:'Tunis',          country:'תוניסיה',        tz:'Africa/Tunis', cen:'Tunisia' },
  { id:'algiers', flag:'🇩🇿', he:'אלג\'יר',        en:'Algiers',        country:'אלג\'יריה',      tz:'Africa/Algiers', cen:'Algeria' },
  { id:'tripoli', flag:'🇱🇾', he:'טריפולי',        en:'Tripoli',        country:'לוב',            tz:'Africa/Tripoli', cen:'Libya' },
  { id:'khartoum', flag:'🇸🇩', he:'חרטום',          en:'Khartoum',       country:'סודאן',          tz:'Africa/Khartoum', cen:'Sudan' },
  { id:'addis', flag:'🇪🇹', he:'אדיס אבבה',      en:'Addis Ababa',    country:'אתיופיה',        tz:'Africa/Addis_Ababa', cen:'Ethiopia' },
  { id:'dar',   flag:'🇹🇿', he:'דאר א-סלאם',     en:'Dar es Salaam',  country:'טנזניה',         tz:'Africa/Dar_es_Salaam', cen:'Tanzania' },
  { id:'kampala', flag:'🇺🇬', he:'קמפלה',          en:'Kampala',        country:'אוגנדה',         tz:'Africa/Kampala', cen:'Uganda' },
  { id:'kigali', flag:'🇷🇼', he:'קיגאלי',         en:'Kigali',         country:'רואנדה',         tz:'Africa/Kigali', cen:'Rwanda' },
  { id:'dakar', flag:'🇸🇳', he:'דקאר',           en:'Dakar',          country:'סנגל',           tz:'Africa/Dakar', cen:'Senegal' },
  { id:'abidjan', flag:'🇨🇮', he:'אביג\'אן',       en:'Abidjan',        country:'חוף השנהב',      tz:'Africa/Abidjan', cen:'Ivory Coast' },
  { id:'kinshasa', flag:'🇨🇩', he:'קינשסה',         en:'Kinshasa',       country:'קונגו',          tz:'Africa/Kinshasa', cen:'DR Congo' },
  { id:'luanda', flag:'🇦🇴', he:'לואנדה',         en:'Luanda',         country:'אנגולה',         tz:'Africa/Luanda', cen:'Angola' },
  { id:'lusaka', flag:'🇿🇲', he:'לוסקה',          en:'Lusaka',         country:'זמביה',          tz:'Africa/Lusaka', cen:'Zambia' },
  { id:'harare', flag:'🇿🇼', he:'הרארה',          en:'Harare',         country:'זימבבואה',       tz:'Africa/Harare', cen:'Zimbabwe' },
  { id:'maputo', flag:'🇲🇿', he:'מאפוטו',         en:'Maputo',         country:'מוזמביק',        tz:'Africa/Maputo', cen:'Mozambique' },
  { id:'portlouis', flag:'🇲🇺', he:'פורט לואי',      en:'Port Louis',     country:'מאוריציוס',      tz:'Indian/Mauritius', cen:'Mauritius' },
];

// ─────────────────────────────────────────────
// State
// ─────────────────────────────────────────────
let saved     = JSON.parse(localStorage.getItem('tatw_cities') || '[]');
let starred   = localStorage.getItem('tatw_starred') || null;
let isLive    = true;
let liveTimer = null;
let refId     = null;
let refH      = 0;
let refM      = 0;

// ─────────────────────────────────────────────
// Boot
// ─────────────────────────────────────────────
(function init() {
  goLive();
  syncToExtStorage(); // keep background.js submenu up to date

  if (typeof chrome !== 'undefined' && chrome.storage?.session) {
    chrome.storage.session.get(['pendingTime', 'pendingCityId', 'rawText'], (data) => {
      chrome.storage.session.remove(['pendingTime', 'pendingCityId', 'rawText']);
      if (!data || !data.pendingTime) return;

      clearInterval(liveTimer);
      isLive = false;
      refH   = data.pendingTime.h;
      refM   = data.pendingTime.m;
      document.getElementById('nowBtn').classList.remove('live');

      const hStr = String(refH).padStart(2,'0');
      const mStr = String(refM).padStart(2,'0');

      if (data.pendingCityId) {
        // User picked a specific city from the submenu
        const city = DB.find(c => c.id === data.pendingCityId);
        refId = data.pendingCityId;
        document.getElementById('headerHint').textContent =
          city ? `${city.flag} ${city.he} — ${hStr}:${mStr}` : `${hStr}:${mStr}`;
      } else {
        // Single item click — no city context, treat as local timezone
        refId = null;
        document.getElementById('headerHint').textContent =
          `"${data.rawText}" → ${hStr}:${mStr}`;
      }

      renderCities();
    });
  }
})();

// ─────────────────────────────────────────────
// Live mode
// ─────────────────────────────────────────────
function goLive() {
  isLive = true;
  refId  = null;
  document.getElementById('nowBtn').classList.add('live');
  document.getElementById('headerHint').textContent = 'לחץ על שעה כדי לשנות ייחוס';
  clearInterval(liveTimer);
  tickLive();
  liveTimer = setInterval(tickLive, 15000);
}

function tickLive() {
  const now = new Date();
  refH = now.getHours();
  refM  = Math.round(now.getMinutes() / 15) * 15 % 60;
  renderCities();
}

// ─────────────────────────────────────────────
// Reference city
// ─────────────────────────────────────────────
function makeRef(cityId) {
  clearInterval(liveTimer);
  isLive = false;
  document.getElementById('nowBtn').classList.remove('live');

  const city  = DB.find(c => c.id === cityId);
  if (!city) return;

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: city.tz, hour: '2-digit', minute: '2-digit', hour12: false
  }).formatToParts(getRefMoment());

  refId = cityId;
  refH  = parseInt(parts.find(p => p.type === 'hour').value);
  refM  = Math.round(parseInt(parts.find(p => p.type === 'minute').value) / 15) * 15 % 60;

  document.getElementById('headerHint').textContent = `ייחוס: ${city.he} — שנה שעה בכרטיסייה`;
  renderCities();
  setTimeout(() => { const s = document.getElementById(`hSel_${cityId}`); if (s) s.focus(); }, 50);
}

function onRefChange() {
  const h = document.getElementById(`hSel_${refId}`);
  const m = document.getElementById(`mSel_${refId}`);
  if (!h || !m) return;
  refH = parseInt(h.value);
  refM = parseInt(m.value);
  renderCities();
}

// Attach change listeners to reference city selects after render
function attachRefSelListeners() {
  if (isLive || !refId) return;
  const hSel = document.getElementById(`hSel_${refId}`);
  const mSel = document.getElementById(`mSel_${refId}`);
  if (hSel) hSel.addEventListener('change', onRefChange);
  if (mSel) mSel.addEventListener('change', onRefChange);
}

// ─────────────────────────────────────────────
// UTC offset helper
// ─────────────────────────────────────────────
function getUTCOffsetMin(tz) {
  const now    = new Date();
  const utcStr = now.toLocaleString('en-US', {
    timeZone: 'UTC', hour12: false,
    year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', second:'2-digit'
  });
  const tzStr  = now.toLocaleString('en-US', {
    timeZone: tz, hour12: false,
    year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', second:'2-digit'
  });
  return (new Date(tzStr) - new Date(utcStr)) / 60000;
}

// ─────────────────────────────────────────────
// Reference moment
// ─────────────────────────────────────────────
function getRefMoment() {
  if (isLive) return new Date();

  if (refId === null) {
    const d = new Date();
    d.setHours(refH, refM, 0, 0);
    return d;
  }

  const city = DB.find(c => c.id === refId);
  if (!city) return new Date();

  const tzOffMin    = getUTCOffsetMin(city.tz);
  const utcTotalMin = refH * 60 + refM - tzOffMin;
  const norm        = ((utcTotalMin % 1440) + 1440) % 1440;

  const d = new Date();
  d.setUTCHours(Math.floor(norm / 60), norm % 60, 0, 0);
  return d;
}

// ─────────────────────────────────────────────
// Reference timezone helper
// ─────────────────────────────────────────────
function getRefTz() {
  if (isLive || refId === null) return Intl.DateTimeFormat().resolvedOptions().timeZone;
  return DB.find(c => c.id === refId)?.tz || Intl.DateTimeFormat().resolvedOptions().timeZone;
}

// ─────────────────────────────────────────────
// Day diff
// ─────────────────────────────────────────────
function dayOf(date, tz) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: tz, year:'numeric', month:'2-digit', day:'2-digit'
  }).format(date);
}

function dayDiff(moment, targetTz) {
  const refTz      = getRefTz();
  const [ly,lm,ld] = dayOf(moment, refTz).split('-').map(Number);
  const [ty,tm,td] = dayOf(moment, targetTz).split('-').map(Number);
  return Math.round((new Date(ty,tm-1,td) - new Date(ly,lm-1,ld)) / 86400000);
}

// ─────────────────────────────────────────────
// Offset badge
// ─────────────────────────────────────────────
function offsetFromRef(targetTz) {
  const diff = getUTCOffsetMin(targetTz) - getUTCOffsetMin(getRefTz());
  if (diff === 0) return 'אותה שעה';
  const sign = diff > 0 ? '+' : '−';
  const abs  = Math.abs(diff);
  const h    = Math.floor(abs / 60);
  const m    = abs % 60;
  return m === 0 ? `${sign}${h}h` : `${sign}${h}h ${m}m`;
}

// ─────────────────────────────────────────────
// Select options HTML
// ─────────────────────────────────────────────
function hourOptions(selected) {
  let html = '';
  for (let h = 0; h < 24; h++) {
    html += `<option value="${h}" ${h === selected ? 'selected' : ''}>${String(h).padStart(2,'0')}</option>`;
  }
  return html;
}
const MIN_OPTS = [0, 15, 30, 45];
function minOptions(selected) {
  return MIN_OPTS.map(m =>
    `<option value="${m}" ${m === selected ? 'selected' : ''}>${String(m).padStart(2,'0')}</option>`
  ).join('');
}

// ─────────────────────────────────────────────
// Render cities
// ─────────────────────────────────────────────
function renderCities() {
  const container = document.getElementById('citiesScroll');

  if (saved.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="es-icon">🌐</div>
        <p>אין ערים עדיין.<br>לחץ <strong>הוסף עיר</strong> כדי להתחיל.</p>
      </div>`;
    return;
  }

  const moment  = getRefMoment();
  const timeFmt = (tz) => new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false
  }).format(moment);
  const dateFmt = (tz) => new Intl.DateTimeFormat('he-IL', {
    timeZone: tz, weekday: 'short', day: 'numeric', month: 'short'
  }).format(moment);

  const sorted = [...saved].sort((a, b) => (a === starred ? -1 : b === starred ? 1 : 0));

  container.innerHTML = sorted.map((id) => {
    const c = DB.find(x => x.id === id);
    if (!c) return '';

    const isRef     = (!isLive && id === refId);
    const isStarred = id === starred;
    const dd        = dayDiff(moment, c.tz);
    const ddHtml    = dd === 0 ? '' :
      dd > 0 ? `<div class="city-day-diff next">+${dd} יום ←</div>` :
               `<div class="city-day-diff prev">${dd} יום</div>`;

    let timeCol;
    if (isRef) {
      timeCol = `
        <div class="city-time-col">
          <div class="city-time-edit">
            <select class="t-sel" id="hSel_${id}">${hourOptions(refH)}</select>
            <span class="t-sep">:</span>
            <select class="t-sel" id="mSel_${id}">${minOptions(refM)}</select>
          </div>
        </div>`;
    } else {
      const time   = timeFmt(c.tz);
      const tClass = dd > 0 ? 'city-time-static next-day' : dd < 0 ? 'city-time-static prev-day' : 'city-time-static';
      timeCol = `
        <div class="city-time-col" data-action="ref" title="הגדר כייחוס">
          <div class="${tClass}">${time}</div>
          <div class="city-date-line">${dateFmt(c.tz)}</div>
          ${ddHtml}
        </div>`;
    }

    const badgeHtml = isRef
      ? `<span class="city-badge ref-tag">ייחוס</span>`
      : `<span class="city-badge offset">${offsetFromRef(c.tz)}</span>`;

    return `
      <div class="city-card ${isRef ? 'is-ref' : ''}" data-id="${id}">
        <div class="city-flag">${c.flag}</div>
        <div class="city-meta">
          <div class="city-name-row">
            <span class="city-name">${c.he}</span>
            <button class="star-btn ${isStarred ? 'starred' : ''}" data-action="star"
              title="${isStarred ? 'הסר מועדף' : 'סמן כמדינה שלי'}">★</button>
          </div>
          <div class="city-country">${c.country}</div>
          <div style="margin-top:3px;">${badgeHtml}</div>
        </div>
        ${timeCol}
        <button class="remove-btn" data-action="remove" title="הסר">✕</button>
      </div>`;
  }).join('');

  attachRefSelListeners();
}

// ─────────────────────────────────────────────
// City actions
// ─────────────────────────────────────────────
function removeCity(cityId) {
  saved = saved.filter(x => x !== cityId);
  if (starred === cityId) { starred = null; localStorage.removeItem('tatw_starred'); }
  if (refId   === cityId) goLive();
  persist();
  renderCities();
}

function toggleStar(cityId) {
  starred = (starred === cityId) ? null : cityId;
  if (starred) localStorage.setItem('tatw_starred', starred);
  else         localStorage.removeItem('tatw_starred');
  renderCities();
}

function persist() {
  localStorage.setItem('tatw_cities', JSON.stringify(saved));
  syncToExtStorage();
}

// Sync city list to chrome.storage.local so background.js can build the submenu
function syncToExtStorage() {
  if (typeof chrome === 'undefined' || !chrome.storage?.local) return;
  const meta = saved.map(id => {
    const c = DB.find(x => x.id === id);
    return c ? { id: c.id, flag: c.flag, he: c.he, tz: c.tz } : null;
  }).filter(Boolean);
  chrome.storage.local.set({ tatw_cities: saved, tatw_cities_meta: meta });
}

// ─────────────────────────────────────────────
// Modal
// ─────────────────────────────────────────────
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('searchInput').value = '';
  renderResults();
  setTimeout(() => document.getElementById('searchInput').focus(), 80);
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function renderResults() {
  const q       = document.getElementById('searchInput').value.trim().toLowerCase();
  const moment  = getRefMoment();
  const timeFmt = (tz) => new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false
  }).format(moment);

  const filtered = DB.filter(c =>
    !q || c.he.includes(q) || c.en.toLowerCase().includes(q) || c.country.includes(q) || (c.cen || '').toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    document.getElementById('resultsList').innerHTML =
      `<div class="no-results">לא נמצאו תוצאות עבור "${q}"</div>`;
    return;
  }

  document.getElementById('resultsList').innerHTML = filtered.map(c => {
    const isAdded = saved.includes(c.id);
    const right   = isAdded
      ? `<span class="result-added">✓ נוסף</span>`
      : `<span class="result-time">${timeFmt(c.tz)}</span>`;
    return `
      <div class="result-item" data-id="${c.id}" style="${isAdded ? 'opacity:.6;' : ''}">
        <div class="result-flag">${c.flag}</div>
        <div class="result-info">
          <div class="result-name">${c.he} <span style="font-size:11px;color:#9ca3af;">${c.en}</span></div>
          <div class="result-country">${c.country}</div>
        </div>
        ${right}
      </div>`;
  }).join('');
}

function toggleCity(id) {
  if (saved.includes(id)) {
    saved = saved.filter(x => x !== id);
  } else {
    saved.push(id);
    closeModal();
  }
  persist();
  renderCities();
  if (document.getElementById('modalOverlay').classList.contains('open')) renderResults();
}

// ─────────────────────────────────────────────
// Event listeners (no inline handlers — required by MV3 CSP)
// ─────────────────────────────────────────────
document.getElementById('nowBtn').addEventListener('click', goLive);
document.getElementById('addBtn').addEventListener('click', openModal);
document.getElementById('closeBtn').addEventListener('click', closeModal);
document.getElementById('searchInput').addEventListener('input', renderResults);

document.getElementById('modalOverlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});

// City card delegation
document.getElementById('citiesScroll').addEventListener('click', (e) => {
  const card = e.target.closest('[data-id]');
  if (!card) return;
  const id = card.dataset.id;

  if (e.target.closest('[data-action="ref"]'))    { makeRef(id);    return; }
  if (e.target.closest('[data-action="star"]'))   { e.stopPropagation(); toggleStar(id); return; }
  if (e.target.closest('[data-action="remove"]')) { removeCity(id); return; }
});

// Search results delegation
document.getElementById('resultsList').addEventListener('click', (e) => {
  const item = e.target.closest('[data-id]');
  if (item) toggleCity(item.dataset.id);
});

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
