// Recreate minimal exported structures expected by mapping module.
export const MANUFACTURER_I_V = [
	{"name":"Esc","code":"KC_ESC","type":32,"value1":0,"value2":41,"value3":0},
	{"name":"F1","code":"KC_F1","type":32,"value1":0,"value2":58,"value3":0},
	{"name":"F2","code":"KC_F2","type":32,"value1":0,"value2":59,"value3":0},
	{"name":"F3","code":"KC_F3","type":32,"value1":0,"value2":60,"value3":0},
	{"name":"F4","code":"KC_F4","type":32,"value1":0,"value2":61,"value3":0},
	{"name":"F5","code":"KC_F5","type":32,"value1":0,"value2":62,"value3":0},
	{"name":"F6","code":"KC_F6","type":32,"value1":0,"value2":63,"value3":0},
	{"name":"F7","code":"KC_F7","type":32,"value1":0,"value2":64,"value3":0},
	{"name":"F8","code":"KC_F8","type":32,"value1":0,"value2":65,"value3":0},
	{"name":"F9","code":"KC_F9","type":32,"value1":0,"value2":66,"value3":0},
	{"name":"F10","code":"KC_F10","type":32,"value1":0,"value2":67,"value3":0},
	{"name":"F11","code":"KC_F11","type":32,"value1":0,"value2":68,"value3":0},
	{"name":"F12","code":"KC_F12","type":32,"value1":0,"value2":69,"value3":0}
];

export const MANUFACTURER_CATEGORIES = [
	{"id":"50","label":"Basic","layout":"full-kb","keycodes":[
		{"name":"Esc","code":"KC_ESC","type":32,"value1":0,"value2":41,"value3":0},
		{"name":"~\n`","code":"KC_GRV","type":32,"value1":0,"value2":53,"value3":0},
		{"name":"!\n1","code":"KC_1","type":32,"value1":0,"value2":30,"value3":0},
		{"name":"Q","code":"KC_Q","type":32,"value1":0,"value2":20,"value3":0},
		{"name":"W","code":"KC_W","type":32,"value1":0,"value2":26,"value3":0},
		{"name":"E","code":"KC_E","type":32,"value1":0,"value2":8,"value3":0},
		{"name":"R","code":"KC_R","type":32,"value1":0,"value2":21,"value3":0},
		{"name":"T","code":"KC_T","type":32,"value1":0,"value2":23,"value3":0},
		{"name":"Y","code":"KC_Y","type":32,"value1":0,"value2":28,"value3":0},
		{"name":"U","code":"KC_U","type":32,"value1":0,"value2":24,"value3":0},
		{"name":"I","code":"KC_I","type":32,"value1":0,"value2":12,"value3":0},
		{"name":"O","code":"KC_O","type":32,"value1":0,"value2":18,"value3":0},
		{"name":"P","code":"KC_P","type":32,"value1":0,"value2":19,"value3":0}
	]}
];

export const MANUFACTURER_KEY_ENTRIES = MANUFACTURER_I_V.concat(
	MANUFACTURER_CATEGORIES.flatMap((c: any) => (c.keycodes as any[]) || [])
);