/* global monogatari */

monogatari.characters ({
	'narrator': {
		name: 'Диктор',
		color: '#b8bec8'
	},
	'o': {
		name: 'Олег',
		color: '#c7c7c7',
		directory: 'oleg',
		sprites: {
			neutral: 'oleg_neutral.png',
			serious: 'oleg_serious.png',
			tense: 'oleg_tense.png',
			determined: 'oleg_determined.png',
			cold: 'oleg_cold.png'
		}
	},
	'zaira': {
		name: 'Заира',
		color: '#c5b8a8',
		directory: 'zaira',
		sprites: {
			neutral: 'zaira_neutral.png',
			slight_smile: 'zaira_slight_smile.png',
			serious: 'zaira_serious.png',
			cold: 'zaira_cold.png',
			intimate: 'zaira_intimate.png',
			vulnerable: 'zaira_vulnerable.png'
		}
	},
	'zhutin': {
		name: 'Жутин',
		color: '#9aa6bd',
		directory: 'zhutin',
		sprites: {
			neutral: 'zhutin_neutral.png',
			warm_smile: 'zhutin_warm_smile.png',
			cold: 'zhutin_cold.png',
			pleased: 'zhutin_pleased.png'
		}
	},
	'homyakov': {
		name: 'Хомяков',
		color: '#8d8d8d',
		directory: 'homyakov',
		sprites: { neutral: 'homyakov_neutral.png' }
	},
	'sergey': {
		name: 'Сергей',
		color: '#777d86',
		directory: 'sergey',
		sprites: { shadow: 'sergey_shadow.png' }
	}
});

monogatari.assets ('scenes', {
	corridor_morning: 'corridor_morning.jpg',
	meeting_hall: 'meeting_hall.jpg',
	office_zaira_night: 'office_zaira_night.jpg',
	dark_corridor: 'dark_corridor.jpg',
	office_zhutin_night: 'office_zhutin_night.jpg',
	office_soft_light: 'office_soft_light.jpg',
	office_night_intimate: 'office_night_intimate.jpg',
	archive_corridor: 'archive_corridor.jpg',
	grand_hall_day: 'grand_hall_day.jpg',
	office_night_tense: 'office_night_tense.jpg',
	night_lonely: 'night_lonely.jpg',
	office_power_night: 'office_power_night.jpg',
	empty_power_office: 'empty_power_office.jpg',
	office_dark_intimate: 'office_dark_intimate.jpg',
	chaos_ending: 'chaos_ending.jpg'
});

monogatari.assets ('music', {
	ambient_low_tension: 'ambient_low_tension.mp3',
	official_dull: 'official_dull.mp3',
	quiet_tension: 'quiet_tension.mp3',
	investigation_tension: 'investigation_tension.mp3',
	heavy_quiet_tension: 'heavy_quiet_tension.mp3',
	slow_attraction: 'slow_attraction.mp3',
	sensual_low: 'sensual_low.mp3',
	official_ominous: 'official_ominous.mp3',
	high_stakes_romance: 'high_stakes_romance.mp3',
	final_decision: 'final_decision.mp3',
	bittersweet_hope: 'bittersweet_hope.mp3',
	cold_power: 'cold_power.mp3',
	lonely_dark: 'lonely_dark.mp3',
	heavy_sensual_dark: 'heavy_sensual_dark.mp3',
	absurd_light: 'absurd_light.mp3',
	dark_sensual_tension: 'dark_sensual_tension.mp3'
});

monogatari.assets ('sounds', {
	door_open: 'door_office_open.wav',
	door_close: 'door_office_close.wav',
	silence_swell: 'silence_swell.wav',
	stinger_bad: 'stinger_bad.wav',
	stinger_reveal: 'stinger_reveal.wav',
	heartbeat: 'heartbeat.wav',
	chair: 'chair_leather.wav'
});

monogatari.script ({
	Start: [
		'show scene corridor_morning with fadeIn',
		'play music ambient_low_tension loop',
		'play sound door_open',
		'show character o neutral at left with fadeIn',
		'narrator В руках Олега новый пропуск и тонкая папка. Люди проходят мимо, почти никто не смотрит.',
		'narrator На пропуске нет должности — только фамилия, фотография и номер кабинета, которого Олег ещё не видел.',
		'narrator Три недели назад Олег был обычным человеком из регионального города. Теперь его провели через боковой вход Администрации и попросили не задавать вопросов.',
		'show character homyakov neutral at right with fadeIn',
		'homyakov Новый человек.',
		'homyakov Помощник по особым поручениям.',
		'narrator Олег ждал объяснений, но Хомяков смотрел на него так, будто объяснения были лишней роскошью.',
		'homyakov Не теряйся.',
		'narrator Он ушёл, не проверив пропуск. Это было первое, что Олег понял о новом месте: здесь ошибки не всегда означали, что человек ошибся.',
		'hide character homyakov with fadeOut',
		'show scene meeting_hall with fadeIn',
		'narrator Долгое совещание. Голоса сливаются. Его никто не представляет.',
		'narrator Министр говорит о стабильности. Кто-то зачитывает цифры. Секретарь ставит печати на папки, которые никто не открывает.',
		'narrator Олег сидит в дальнем конце стола и пытается понять, зачем его вообще посадили в этот зал.',
		'show character zaira neutral at right with fadeIn',
		{
			Choice: {
				Dialog: 'Что делает Олег?',
				Ignore: {
					Text: 'Сделать вид, что ничего не заметил.',
					Do: 'jump Act1_Zaira_Distance'
				},
				Look: {
					Text: 'Ответить взглядом.',
					Do: 'jump Act1_Zaira_Look'
				}
			}
		}
	],

	Act1_Zaira_Distance: [
		'narrator Олег опустил глаза в бумаги и сделал вид, что занят цифрами.',
		'narrator Это было безопаснее. В этом здании безопасность почти всегда начиналась с правильно выбранного выражения лица.',
		'zaira Вы умеете читать документы или только держите их для вида?',
		'narrator Олег не сразу понял, что Заира говорит с ним. Она уже смотрела в свои бумаги.',
		'narrator Он ответил коротко. Она больше не улыбнулась, но запомнила ответ.',
		'jump Act1_Zaira_Office'
	],

	Act1_Zaira_Look: [
		'show character zaira slight_smile at right with fadeIn',
		'narrator Олег не отвёл взгляд.',
		'narrator Заира продолжала смотреть ещё секунду, потом закрыла папку. Это выглядело не как жест интереса, а как отметка в памяти.',
		'zaira После совещания зайдите ко мне.',
		'narrator Она произнесла это тихо, не поворачивая головы. Олег понял, что отказ прозвучал бы громче любого ответа.',
		'jump Act1_Zaira_Office'
	],

	Act1_Zaira_Office: [
		'show scene office_zaira_night with fadeIn',
		'play music quiet_tension loop',
		'play sound door_close',
		'show character o neutral at left with fadeIn',
		'show character zaira serious at right with fadeIn',
		'zaira Закройте дверь.',
		'zaira Вы — случайность. А случайности в этом здании либо очень быстро становятся инструментом… либо перестают быть проблемой.',
		'narrator Она не приглашает его сесть. На столе лежит его личное дело, хотя Олег ни разу не видел эту папку в отделе кадров.',
		'o Я думал, меня назначили помощником.',
		'zaira Вас назначили так, чтобы никто не смог вспомнить, кто именно это сделал.',
		'o А вы знаете?',
		'zaira Я знаю, кому будет удобно, если вы останетесь живы и полезны.',
		'narrator Впервые за весь день Олег услышал в её голосе не приказ, а предупреждение.',
		{
			Choice: {
				Dialog: 'Вы уже поняли, куда попали?',
				Distance: {
					Text: 'Сохранить дистанцию.',
					Do: 'jump Act1_Distance'
				},
				Close: {
					Text: 'Не отстраняться.',
					Do: 'jump Act1_Close'
				}
			}
		}
	],

	Act1_Distance: [
		'show character o tense at left with fadeIn',
		'zaira Осторожный. Это хорошо.',
		'zaira Не пытайтесь понравиться людям, которые пригласили вас сюда.',
		'o А если я не знаю, кто меня пригласил?',
		'zaira Тогда считайте, что пригласили все.',
		'narrator Заира отошла к столу и открыла его папку.',
		'zaira Завтра вам дадут первое поручение. Не подписывайте ничего, чего не понимаете.',
		'jump Act1_Corridor'
	],

	Act1_Close: [
		'show character o neutral at left with fadeIn',
		'show character zaira intimate at right with fadeIn',
		'zaira Либо вы очень смелый… либо ещё совсем ничего не поняли.',
		'o Я пытаюсь понять.',
		'zaira Это хуже, чем кажется.',
		'narrator Заира отступила первой. В её кабинете снова стало достаточно воздуха, но легче не стало.',
		'zaira Завтра вам дадут первое поручение. С этого момента за вами начнут наблюдать.',
		'jump Act1_Corridor'
	],

	Act1_Corridor: [
		'show scene dark_corridor with fadeIn',
		'play music investigation_tension loop',
		'show character zhutin cold at right with fadeIn',
		'show character homyakov neutral at left with fadeIn',
		'narrator После разговора с Заирой Олег выходит в коридор, ведущий к служебным кабинетам. Он собирается найти лифт, но слышит голоса за ближайшей дверью.',
		'narrator Один из голосов он уже знает: это Жутин, человек, к которому его направили с новым поручением. Второй принадлежит Хомякову — его молчаливому помощнику.',
		'narrator Дверь закрыта не до конца. Олег останавливается у стены: если войти, его заметят; если уйти, он больше не узнает, о чём говорят без него.',
		'zhutin Я должен стать тем, кого нельзя будет просто вычеркнуть.',
		'homyakov Будет сделано.',
		'zhutin Не речь. Не памятник. Что-нибудь, после чего даже враги будут вынуждены повторять моё имя.',
		'narrator Олег остановился за дверью. В разговоре было что-то большее, чем обычное президентское тщеславие.',
		{
			Choice: {
				Dialog: 'Остаться или уйти?',
				Leave: {
					Text: 'Тихо уйти.',
					Do: 'jump Act2'
				},
				Listen: {
					Text: 'Остаться и слушать ещё.',
					Do: 'jump Act1_Listen'
				}
			}
		}
	],

	Act1_Listen: [
		'play sound silence_swell',
		'zhutin И этот новый. Помощник. Присмотрись.',
		'homyakov Будет сделано.',
		'jump Act2'
	],

	Act2: [
		'show scene office_zhutin_night with fadeIn',
		'play music heavy_quiet_tension loop',
		'show character o neutral at left with fadeIn',
		'show character zhutin warm_smile at right with fadeIn',
		'zhutin Ты ведь понимаешь, что обычные люди сюда не попадают?',
		'zhutin А ты попал. Значит, либо очень везучий… либо нужный.',
		'zhutin Мне нравятся люди, которые появляются из ниоткуда. У них ещё нет старых долгов.',
		'zhutin Я могу сделать тебя… заметным. В истории.',
		'narrator Жутин не предлагает должность. Он предлагает Олегу объяснение его собственного существования.',
		'o А если я не хочу быть заметным?',
		'zhutin Тогда ты останешься удобным. Это тоже форма заметности.',
		'zhutin Здесь все думают, что власть — это право приказывать. На самом деле власть — это право решать, какую версию событий будут считать правдой.',
		{
			Choice: {
				Dialog: 'Как отвечает Олег?',
				Work: {
					Text: 'Я готов работать. Если это действительно важно.',
					Do: 'jump Act2_Work'
				},
				Neutral: {
					Text: 'Пока просто пытаюсь понять, что от меня требуется.',
					Do: 'jump Act2_Neutral'
				},
				Distant: {
					Text: 'Я не искал всего этого. Просто оказался здесь.',
					Do: 'jump Act2_Distant'
				}
			}
		}
	],

	Act2_Work: [
		'zhutin Хорошо. Тогда будем разговаривать чаще.',
		'zhutin У тебя нет старых обязательств. Поэтому тебе можно поручить то, что нельзя поручать старым людям.',
		'o Что именно?',
		'zhutin Пока — слушать. Потом — выбирать, кому пересказать услышанное.',
		'jump Act2_Zaira'
	],

	Act2_Neutral: [
		'zhutin Понимание — тоже полезный навык. Приходи, когда будут вопросы.',
		'o Здесь вопросы опаснее ответов.',
		'zhutin Поэтому хорошие вопросы задают только один раз.',
		'jump Act2_Zaira'
	],

	Act2_Distant: [
		'show character zhutin cold at right with fadeIn',
		'zhutin Все так говорят сначала. Потом привыкают.',
		'zhutin А когда перестают привыкать, начинают объяснять себе, что выбора всё равно не было.',
		'o И вы так объясняете?',
		'zhutin Я уже давно ничего себе не объясняю.',
		'jump Act2_Zaira'
	],

	Act2_Zaira: [
		'show scene office_soft_light with fadeIn',
		'play music slow_attraction loop',
		'show character o neutral at left with fadeIn',
		'show character zaira serious at right with fadeIn',
		'narrator После разговора с Жутиным Олег не возвращается в общий коридор. Он идёт прямо в кабинет Заиры — теперь ему нужно понять, зачем Жутин начал задавать вопросы.',
		'narrator Заира уже ждёт его у стола. По её лицу невозможно определить, знала ли она о разговоре заранее.',
		'zaira Разговоры становятся длиннее. Уже почти не про работу.',
		'zaira Вы быстро научились приходить без вызова.',
		'o Дверь была открыта.',
		'zaira В этом здании открытая дверь редко означает приглашение.',
		'narrator Заира говорит спокойно, но не отходит. На краю стола лежит её телефон экраном вниз.',
		'zaira Что вам сказал Жутин?',
		'o Он задавал вопросы.',
		'zaira Тогда он уже решил, что вы ему нужны.',
		'zaira Вы опасный человек. Сами ещё не понимаете, насколько.',
		'jump Act2_Intimacy'
	],

	Act2_Intimacy: [
		'show scene office_night_intimate with fadeIn',
		'play music sensual_low loop',
		'show character o neutral at left with fadeIn',
		'show character zaira intimate at right with fadeIn',
		'zaira Я могу остановиться. Прямо сейчас. Но если ты останешься… я уже не обещаю, что смогу контролировать, что будет дальше.',
		'o А если ты остановишься?',
		'zaira Тогда завтра всё равно наступит.',
		'narrator Вопрос был не о близости. Олег понял это слишком поздно: Заира проверяла, может ли он выдержать отсутствие контроля.',
		{
			Choice: {
				Dialog: 'Что делает Олег?',
				Lead: {
					Text: 'Остаётся и позволяет ей вести.',
					Do: 'jump Act2_Lead'
				},
				Initiative: {
					Text: 'Остаётся и проявляет инициативу.',
					Do: 'jump Act2_Initiative'
				},
				Stop: {
					Text: 'Остановиться на грани.',
					Do: 'jump Act2_Stop'
				}
			}
		}
	],

	Act2_Lead: [
		'play sound heartbeat',
		'zaira Тише. Здесь нельзя шуметь.',
		'zaira Ты не понимаешь, во что ввязался. И я тоже уже не могу остановиться.',
		'jump Act2_Archive'
	],

	Act2_Initiative: [
		'play sound heartbeat',
		'zaira Неожиданно. Теперь ты понимаешь, что это меняет?',
		'jump Act2_Archive'
	],

	Act2_Stop: [
		'zaira Хорошо. Но это ничего не меняет. Только откладывает.',
		'jump Act2_Archive'
	],

	Act2_Archive: [
		'show scene archive_corridor with fadeIn',
		'play music investigation_tension loop',
		'show character o neutral at left with fadeIn',
		'show character sergey shadow at right with fadeIn',
		'sergey Иногда документ лежит на виду именно потому, что его никто не читает.',
		'narrator Сергей не представляется. Олег уже знает его лицо: серые коридоры, лифт, отражение в стекле переговорной.',
		'o Вы давно за мной ходите?',
		'sergey Достаточно давно, чтобы понять: вы пока не решили, кто вы.',
		'o А кто решил за вас?',
		'sergey Я не решаю. Я фиксирую.',
		{
			Choice: {
				Dialog: 'Решение Олега:',
				Investigate: {
					Text: 'Копать глубже.',
					Do: 'jump Act2_Investigate'
				},
				Safe: {
					Text: 'Пока не лезть.',
					Do: 'jump Act2_Safe'
				}
			}
		}
	],

	Act2_Investigate: [
		'play sound stinger_reveal',
		'narrator В одном из списков уже мелькала фамилия Хабибулиной.',
		'sergey Теперь ты знаешь достаточно, чтобы стать проблемой.',
		'jump Act3'
	],

	Act2_Safe: [
		'narrator Олег закрыл папку. Информации меньше, но пока безопаснее.',
		'sergey Разумно. Пока.',
		'jump Act3'
	],

	Act3: [
		'show scene grand_hall_day with fadeIn',
		'play music official_ominous loop',
		'show character o neutral at center with fadeIn',
		'show character zhutin neutral at right with fadeIn',
		'show character zaira cold at left with fadeIn',
		'zhutin Завтра я приму решение, которое войдёт в историю.',
		'zhutin Настоящую историю. Не ту, что пишут в учебниках сейчас.',
		'narrator В зале никто не хлопает. Хомяков стоит у стены, Сергей смотрит в окно, а Заира не записывает ни слова.',
		'narrator Олег понимает: решение уже принято. Завтра будет только момент, когда его покажут остальным.',
		'hide character zhutin with fadeOut',
		'show scene office_night_tense with fadeIn',
		'play music high_stakes_romance loop',
		'show character zaira serious at right with fadeIn',
		'zaira Моё имя уже в одном из списков. «На всякий случай».',
		'zaira У меня есть план. Не самый чистый. Но он может сработать.',
		'zaira Я могу вытащить нас обоих. Или хотя бы тебя.',
		'o Почему ты говоришь это мне?',
		'zaira Потому что ты ещё способен уйти.',
		'o А ты?',
		'zaira Я слишком долго оставалась внутри, чтобы считать выход дверью.',
		{
			Choice: {
				Dialog: 'Решай сейчас. Потому что завтра будет поздно.',
				With_Zaira: {
					Text: 'Я с тобой.',
					Do: 'jump Act3_With_Zaira'
				},
				Own_Way: {
					Text: 'Мне нужно сделать это по-своему.',
					Do: 'jump Act3_Own_Way'
				},
				Tell_Zhutin: {
					Text: 'Я должен сказать об этом Жутину.',
					Do: 'jump Act3_Betray'
				}
			}
		}
	],

	Act3_With_Zaira: [
		'zaira Тогда слушай внимательно. И не задавай лишних вопросов.',
		'jump Act3_Final'
	],

	Act3_Own_Way: [
		'zaira Как скажешь. Только не проиграй.',
		'jump Act3_Final'
	],

	Act3_Betray: [
		'show character zaira cold at right with fadeIn',
		'zaira Поняла. Тогда больше ничего не говори.',
		'jump Act3_Final'
	],

	Act3_Final: [
		'show scene night_lonely with fadeIn',
		'play music final_decision loop',
		'show character o neutral at center with fadeIn',
		'narrator До великого решения Жутина оставались часы.',
		'narrator В телефоне Олега три непрочитанных сообщения: от неизвестного номера, от секретаря Жутина и от Заиры.',
		'narrator В каждом сообщении одна и та же мысль, сформулированная по-разному: завтра ему придётся назвать сторону.',
		{
			Choice: {
				Dialog: 'Какой путь выбирает Олег?',
				Love: { Text: 'Путь любви.', Do: 'jump Ending_Love' },
				Power: { Text: 'Путь власти.', Do: 'jump Ending_Power' },
				Dark: { Text: 'Тёмный путь.', Do: 'jump Ending_Dark' },
				Hard: { Text: 'Жёсткий путь.', Do: 'jump Ending_Hard' },
				Absurd: { Text: 'Абсурдный путь.', Do: 'jump Ending_Absurd' }
			}
		}
	],

	Ending_Love: [
		'show scene empty_power_office with fadeIn',
		'play music bittersweet_hope loop',
		'show character o neutral at left with fadeIn',
		'show character zaira vulnerable at right with fadeIn',
		'zaira Ты понимаешь, что теперь нас будут искать?',
		'o Знаю.',
		'zaira Тогда идём. Пока ещё можем.',
		'narrator Совсия начала медленно и относительно мирно разваливаться. Заира осталась рядом с Олегом.',
		'end'
	],

	Ending_Power: [
		'show scene office_power_night with fadeIn',
		'play music cold_power loop',
		'show character o cold at left with fadeIn',
		'show character zaira serious at right with fadeIn',
		'zaira Ты стал таким же.',
		'o Нет. Я стал другим. Просто тоже наверху.',
		'narrator Система выжила. Любовь осталась, но навсегда переплелась с контролем и расчётом.',
		'end'
	],

	Ending_Dark: [
		'show scene empty_power_office with fadeIn',
		'play music lonely_dark loop',
		'show character o cold at center with fadeIn',
		'narrator Жутин убран. Хомяков сломан. Сергей исчез.',
		'narrator Совсия продолжает существовать. Олег — новый хозяин. Любви больше нет.',
		'end'
	],

	Ending_Hard: [
		'show scene office_dark_intimate with fadeIn',
		'play music heavy_sensual_dark loop',
		'show character o neutral at left with fadeIn',
		'show character zaira intimate at right with fadeIn',
		'zaira То, что было между нами раньше, умерло.',
		'o Осталось что-то другое.',
		'narrator Они остались вместе: более зависимые, более тёмные и гораздо сильнее связанные.',
		'end'
	],

	Ending_Absurd: [
		'show scene chaos_ending with fadeIn',
		'play music absurd_light loop',
		'show character o neutral at left with fadeIn',
		'show character zaira serious at right with fadeIn',
		'zaira Мы что, серьёзно только что это устроили?',
		'o Похоже, да.',
		'narrator Совсия развалилась слишком глупо, чтобы это была трагедия. Олег и Заира исчезли из большой политики.',
		'end'
	]
});
