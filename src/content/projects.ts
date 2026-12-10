export const categories=['Featured work','Branding','Digital','Social media','Music','Experiments'];
export const projects=[
 {id:'orbit',title:'ORBIT',subtitle:'An identity in constant motion.',category:'Branding',color:'#e2ff53',ink:'#131313',year:'Concept 01',kind:'festival identity'},
 {id:'forma',title:'forma',subtitle:'Objects for a different everyday.',category:'Digital',color:'#fa563d',ink:'#3b1612',year:'Concept 02',kind:'digital experience'},
 {id:'pulse',title:'PULSE',subtitle:'Feel the frequency.',category:'Music',color:'#262057',ink:'#d0b4ff',year:'Concept 03',kind:'music & culture'},
 {id:'northline',title:'NORTH\nLINE',subtitle:'A new perspective on progress.',category:'Branding',color:'#b8d0e5',ink:'#173849',year:'Concept 04',kind:'brand direction'},
 {id:'frame',title:'FRAME / 01',subtitle:'Stories made to stand out.',category:'Social media',color:'#f4b6d0',ink:'#551f3f',year:'Concept 05',kind:'social campaign'},
 {id:'mono',title:'M—L',subtitle:'Less noise. More meaning.',category:'Experiments',color:'#e7e5df',ink:'#151515',year:'Concept 06',kind:'identity study'}
];
export type Project=typeof projects[number];
