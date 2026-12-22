// C10 的位置：R3VP=375x667 phone → 直放的火箭和舞會；其餘 R3VP 呼叫跳過
if(process.env.R3VP){if(process.argv[2]==='phone'&&process.env.R3VP==='375x667'){delete process.env.R3VP;require('./disp.js')(['cd .. && node visit5.js','cd .. && node rcstuck.js','VP=phone PLACES=moon,jupiter,saturn node rocket32.js','VP=phone node dance32.js'])}}
else require('./t_cam_run.js');
