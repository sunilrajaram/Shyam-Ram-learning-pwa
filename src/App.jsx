import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen, Calculator, CheckCircle2, ChevronLeft, ChevronRight,
  Gamepad2, Home, Mic, Pencil, RotateCcw, Sparkles, Sprout,
  Star, Trophy, Users, Volume2, WifiOff, XCircle
} from 'lucide-react';

const kids = ['Sai Shyam', 'Sai Ram'];
const STORAGE_KEY = 'twin-learning-pwa-v1';

const monthPlan = [
  {day:1,title:'I Am Ready!',theme:'Letters A-C, sight words and numbers 1-10',reading:['I','am','a','cat'],writing:['A','a','I am'],sentence:'I am a cat.',math:[q('How many apples? 🍎🍎🍎','3',['2','3','4']),q('What comes after 5?','6',['4','6','8']),q('Count: ⭐⭐⭐⭐','4',['3','4','5'])],challenge:'Both twins read: I am a cat.',reward:'Reading Seed'},
  {day:2,title:'My Bag',theme:'School words and numbers 11-15',reading:['bag','pen','mat','I see'],writing:['B','b','bag'],sentence:'I see a bag.',math:[q('What comes before 12?','11',['10','11','13']),q('Which is bigger? 14 or 9','14',['9','14','Same']),q('Count: 🖊️🖊️🖊️🖊️🖊️','5',['4','5','6'])],challenge:'Find 3 school items and say their names.',reward:'Pencil Badge'},
  {day:3,title:'The Red Ball',theme:'CVC words, colour words and numbers 16-20',reading:['red','ball','bat','hat'],writing:['red','ball','bat'],sentence:'The ball is red.',math:[q('What comes after 18?','19',['17','19','20']),q('Which is smaller? 16 or 20','16',['16','20','Same']),q('2 + 1 = ?','3',['2','3','4'])],challenge:'Pass a ball and read one word each turn.',reward:'Red Star'},
  {day:4,title:'Cat Family',theme:'-at word family and number order',reading:['cat','bat','hat','mat','sat'],writing:['cat','mat','The cat sat.'],sentence:'The cat sat on a mat.',math:[q('What is missing? 7, 8, __, 10','9',['6','9','11']),q('Which is bigger? 12 or 15','15',['12','15','Same']),q('3 + 2 = ?','5',['4','5','6'])],challenge:'Twin A reads; Twin B picks the matching word.',reward:'Cat Paw'},
  {day:5,title:'Run in the Sun',theme:'-un words and addition introduction',reading:['sun','run','fun','bun'],writing:['sun','run','I run.'],sentence:'I run in the sun.',math:[q('2 + 1 = ?','3',['1','3','5']),q('3 + 2 = ?','5',['4','5','6']),q('10 + 0 = ?','10',['0','10','11'])],challenge:'Run to the correct number card.',reward:'Sun Coin'},
  {day:6,title:'Dog and Log',theme:'-og words and shapes',reading:['dog','log','fog','big'],writing:['dog','big','The dog is big.'],sentence:'The dog is big.',math:[q('Which shape has 3 sides?','Triangle',['Circle','Triangle','Square']),q('Which shape is round?','Circle',['Circle','Square','Triangle']),q('4 + 1 = ?','5',['3','5','6'])],challenge:'Build a shape house together.',reward:'Shape Gem'},
  {day:7,title:'Week 1 Quest',theme:'Revision: words and numbers 1-20',reading:['I','am','cat','bat','sun','dog'],writing:['I am','cat','sun'],sentence:'I am a big dog.',math:[q('Count to 20: what comes after 19?','20',['18','20','21']),q('5 + 5 = ?','10',['8','10','12']),q('Which is smaller? 6 or 13','6',['6','13','Same'])],challenge:'Team quiz: 10 stars if both finish.',reward:'Little Reader Trophy'},
  {day:8,title:'Pin and Win',theme:'-in words and numbers 21-25',reading:['pin','win','tin','fin'],writing:['pin','win','I win.'],sentence:'I win a pin.',math:[q('What comes after 24?','25',['23','25','26']),q('20 + 1 = ?','21',['20','21','22']),q('2 tens + 3 ones = ?','23',['20','23','32'])],challenge:'Read 4 words clearly in a word race.',reward:'Winner Flag'},
  {day:9,title:'My House',theme:'Common nouns and numbers 26-30',reading:['house','door','room','bed'],writing:['house','bed','This is my house.'],sentence:'This is my house.',math:[q('What comes before 30?','29',['28','29','31']),q('3 tens + 0 ones = ?','30',['3','30','13']),q('6 + 2 = ?','8',['7','8','9'])],challenge:'Draw a house together and label two parts.',reward:'Home Badge'},
  {day:10,title:'Bus to School',theme:'Transport words and skip counting by 2',reading:['bus','car','van','go'],writing:['bus','car','We go.'],sentence:'We go by bus.',math:[q('Skip count: 2, 4, 6, __','8',['7','8','9']),q('A car has how many wheels?','4',['2','3','4']),q('5 + 5 = ?','10',['9','10','11'])],challenge:'Make a toy traffic line and count wheels.',reward:'Bus Ticket'},
  {day:11,title:'Look and See',theme:'Sight words look, see, this and that',reading:['look','see','this','that'],writing:['look','see','I see a cat.'],sentence:'Look! I see a cat.',math:[q('What comes after 34?','35',['33','35','36']),q('10 + 1 = ?','11',['10','11','12']),q('Which is bigger? 31 or 35','35',['31','35','Same'])],challenge:'One twin points, one twin says: I see...',reward:'Eye Spy Badge'},
  {day:12,title:'Apple Math',theme:'Food words and addition within 10',reading:['apple','mango','milk','like'],writing:['apple','I like mango.'],sentence:'I like mango and milk.',math:[q('4 + 3 = ?','7',['6','7','8']),q('5 + 2 = ?','7',['5','7','9']),q('1 + 8 = ?','9',['8','9','10'])],challenge:'Both solve 3 fruit sums with counters.',reward:'Apple Star'},
  {day:13,title:'Top Cap Map',theme:'-ap words and patterns',reading:['cap','map','tap','nap'],writing:['cap','map','Tap the map.'],sentence:'Tap the map.',math:[q('Pattern: red, blue, red, blue, __','red',['red','green','yellow']),q('Pattern: A, A, B, A, A, __','B',['A','B','C']),q('7 + 2 = ?','9',['8','9','10'])],challenge:'Create a block pattern for each other.',reward:'Pattern Ribbon'},
  {day:14,title:'Week 2 Quest',theme:'Revision: words, sentences and numbers 21-40',reading:['pin','bus','house','look','apple'],writing:['I see a bus.','I like apple.'],sentence:'I see a bus near my house.',math:[q('4 tens = ?','40',['4','14','40']),q('What comes before 38?','37',['36','37','39']),q('8 + 2 = ?','10',['9','10','11'])],challenge:'Twin team earns a garden tree.',reward:'Math Explorer Trophy'},
  {day:15,title:'Little Sentences',theme:'Reading 3-word sentences',reading:['I am Sam.','I see cat.','The dog ran.'],writing:['I am happy.','The cat sat.'],sentence:'I am happy.',math:[q('What comes after 44?','45',['43','45','46']),q('4 tens + 2 ones = ?','42',['24','42','40']),q('6 + 2 = ?','8',['7','8','9'])],challenge:'Each twin reads 2 sentences aloud.',reward:'Sentence Crown'},
  {day:16,title:'Big and Small',theme:'Adjectives and comparison',reading:['big','small','long','short'],writing:['big dog','small cat','The ball is big.'],sentence:'The small cat sees a big dog.',math:[q('Which is longer? Pencil or sofa','sofa',['pencil','sofa','same']),q('Which is heavier? feather or stone','stone',['feather','stone','same']),q('9 + 1 = ?','10',['8','10','11'])],challenge:'Sort 5 household objects by size.',reward:'Compare Medal'},
  {day:17,title:'Addition Heroes',theme:'Addition within 20',reading:['more','plus','make','have'],writing:['I have 5 pens.','I have more.'],sentence:'I have more pens.',math:[q('7 + 3 = ?','10',['9','10','11']),q('8 + 2 = ?','10',['8','10','12']),q('10 + 5 = ?','15',['14','15','16'])],challenge:'Twin A builds a sum, Twin B answers.',reward:'Plus Shield'},
  {day:18,title:'Animal Readers',theme:'Animal words and story reading',reading:['fish','bird','frog','duck'],writing:['fish','bird','I see a frog.'],sentence:'I see a frog jump.',math:[q('A bird has how many legs?','2',['2','4','6']),q('2 birds + 1 bird = ?','3',['2','3','4']),q('A frog can...','jump',['read','jump','write'])],challenge:'Make animal sounds after reading words.',reward:'Animal Badge'},
  {day:19,title:'Can You Read?',theme:'can sentence pattern',reading:['can','run','jump','play'],writing:['I can run.','I can jump.'],sentence:'I can run and play.',math:[q('What comes after 49?','50',['48','50','51']),q('9 + 5 = ?','14',['13','14','15']),q('What is missing? 46, 47, __, 49','48',['45','48','50'])],challenge:'Read and act: run, jump, play.',reward:'Action Star'},
  {day:20,title:'Story Day 1',theme:'Short story reading',reading:['I am Tom.','I have a dog.','The dog can run.'],writing:['I have a dog.','The dog can run.'],sentence:'I have a dog. The dog can run.',math:[q('Number bond: 6 + ? = 10','4',['3','4','5']),q('12 + 3 = ?','15',['14','15','16']),q('10 + 8 = ?','18',['16','18','20'])],challenge:'One twin reads line 1, the other line 2.',reward:'Story Book'},
  {day:21,title:'Week 3 Quest',theme:'Reading fluency and addition review',reading:['I can run.','I see a bird.','The dog is big.'],writing:['I see a bird.','I can play.'],sentence:'I can read. I can play.',math:[q('11 + 4 = ?','15',['14','15','16']),q('13 + 2 = ?','15',['13','15','17']),q('5 tens = ?','50',['5','15','50'])],challenge:'Read 5 sentences as a team.',reward:'Fluent Reader Trophy'},
  {day:22,title:'Take Away Fun',theme:'Subtraction introduction',reading:['take','away','left','less'],writing:['Take away.','I have less.'],sentence:'Take away two. Three are left.',math:[q('5 - 2 = ?','3',['2','3','4']),q('8 - 3 = ?','5',['4','5','6']),q('10 - 1 = ?','9',['8','9','10'])],challenge:'Act out subtraction with counters.',reward:'Minus Shield'},
  {day:23,title:'Numbers to 75',theme:'51-75 and sentence copying',reading:['here','there','come','go'],writing:['Come here.','Go there.'],sentence:'Come here and go there.',math:[q('What comes after 74?','75',['73','75','76']),q('6 tens + 2 ones = ?','62',['26','62','60']),q('20 - 5 = ?','15',['10','15','25'])],challenge:'Twin number caller: find the number.',reward:'Number Rocket'},
  {day:24,title:'Numbers to 100',theme:'76-100 and reading confidence',reading:['school','book','pencil','teacher'],writing:['I go to school.','This is my book.'],sentence:'I go to school with my book.',math:[q('What comes after 99?','100',['98','100','101']),q('9 tens + 0 ones = ?','90',['9','90','99']),q('100 is made of how many tens?','10',['1','10','100'])],challenge:'Build a 100 chart together.',reward:'100 Crown'},
  {day:25,title:'Subtraction Heroes',theme:'Subtraction within 20',reading:['five','ten','many','few'],writing:['I have five.','Few are left.'],sentence:'I have ten. Few are left.',math:[q('12 - 2 = ?','10',['9','10','11']),q('15 - 5 = ?','10',['5','10','15']),q('18 - 3 = ?','15',['14','15','16'])],challenge:'Both make one subtraction story.',reward:'Story Sum Badge'},
  {day:26,title:'My First Paragraph',theme:'4-line reading and writing',reading:['My name is Sai.','I have a ball.','It is red.','I like to play.'],writing:['My name is Sai.','I like to play.'],sentence:'My name is Sai. I like to play.',math:[q('14 + 2 = ?','16',['15','16','17']),q('16 - 4 = ?','12',['10','12','14']),q('10 + 10 = ?','20',['10','20','30'])],challenge:'Record both twins reading the paragraph.',reward:'Voice Reader Badge'},
  {day:27,title:'Time and Money Play',theme:'Basic time and Indian coins',reading:['time','day','coin','shop'],writing:['It is day.','I have a coin.'],sentence:'I have a coin in the shop.',math:[q('Which comes first? Morning or night','Morning',['Night','Morning','Evening']),q('₹2 + ₹5 = ?','₹7',['₹5','₹7','₹10']),q('Which is more? ₹10 or ₹5','₹10',['₹5','₹10','Same'])],challenge:'Pretend shop: one buys, one sells.',reward:'Shop Star'},
  {day:28,title:'Shape City',theme:'Shapes, drawing and descriptive words',reading:['circle','square','star','line'],writing:['This is a circle.','I draw a star.'],sentence:'I draw a star and a circle.',math:[q('A square has how many sides?','4',['3','4','5']),q('Which shape looks like a ball?','Circle',['Circle','Square','Triangle']),q('Pattern: star, circle, star, circle, __','star',['star','line','square'])],challenge:'Build a shape city together.',reward:'Builder Badge'},
  {day:29,title:'Grand Practice',theme:'Month revision',reading:['I see a big dog.','The cat can run.','This is my school.'],writing:['I can read.','I can add.'],sentence:'I can read and I can add.',math:[q('17 + 3 = ?','20',['19','20','21']),q('20 - 7 = ?','13',['12','13','14']),q('What comes before 100?','99',['90','99','101'])],challenge:'Team earns stars for every correct answer.',reward:'Revision Trophy'},
  {day:30,title:'Class 1 Champion',theme:'Final mission',reading:['I am ready.','I can read words.','I can do maths.'],writing:['I am ready for Class 1.'],sentence:'I am ready for Class 1.',math:[q('10 + 8 = ?','18',['16','18','20']),q('20 - 5 = ?','15',['10','15','25']),q('7 tens + 5 ones = ?','75',['57','75','70'])],challenge:'Twin certificate ceremony and garden completion.',reward:'Class 1 Champion Trophy'}
];

function q(question, answer, options) { return { q: question, a: answer, options }; }
function safeLoad() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; } }
function speak(text) {
  if ('speechSynthesis' in window) {
    const msg = new SpeechSynthesisUtterance(String(text));
    msg.rate = 0.78; msg.pitch = 1.05;
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(msg);
  }
}

export default function App() {
  const saved = safeLoad();
  const [screen, setScreen] = useState(saved.screen || 'home');
  const [dayIndex, setDayIndex] = useState(saved.dayIndex || 0);
  const [selectedKid, setSelectedKid] = useState(saved.selectedKid || kids[0]);
  const [completed, setCompleted] = useState(saved.completed || {});
  const [scores, setScores] = useState(saved.scores || {});
  const [activeTab, setActiveTab] = useState('reading');
  const [tvStep, setTvStep] = useState(0);
  const [online, setOnline] = useState(navigator.onLine);

  const day = monthPlan[dayIndex];
  const kidKey = `${selectedKid}-${day.day}`;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({screen, dayIndex, selectedKid, completed, scores}));
  }, [screen, dayIndex, selectedKid, completed, scores]);

  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener('online', on); window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') nextDay();
      if (e.key === 'ArrowLeft') prevDay();
      if (e.key === 'Enter') speak(day.sentence);
      if (e.key === '1') setScreen('lesson');
      if (e.key === '2') setScreen('tv');
      if (e.key === '3') setScreen('parent');
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  const stats = useMemo(() => {
    const perKid = Object.fromEntries(kids.map(k => [k, monthPlan.filter(d => completed[`${k}-${d.day}`]).length]));
    const teamDays = monthPlan.filter(d => kids.every(k => completed[`${k}-${d.day}`])).length;
    const totalStars = Object.values(scores).reduce((a,b) => a + Number(b || 0), 0) + Object.keys(completed).length * 10;
    return { perKid, teamDays, totalStars };
  }, [completed, scores]);

  function nextDay(){ setDayIndex(i => Math.min(monthPlan.length - 1, i + 1)); setTvStep(0); }
  function prevDay(){ setDayIndex(i => Math.max(0, i - 1)); setTvStep(0); }
  function markComplete(){ setCompleted(prev => ({...prev, [kidKey]: true})); speak(`Great job ${selectedKid}. You completed day ${day.day}.`); }
  function addScore(points){ const key = `${selectedKid}-${day.day}`; setScores(prev => ({...prev, [key]: Number(prev[key] || 0) + points})); }
  function reset(){ setCompleted({}); setScores({}); setDayIndex(0); setTvStep(0); }

  return <div className="app">
    <TopBar online={online} selectedKid={selectedKid} setSelectedKid={setSelectedKid} screen={screen} setScreen={setScreen}/>
    <main className="main">
      {screen === 'home' && <HomeScreen stats={stats} setScreen={setScreen} day={day}/>}      
      {screen === 'lesson' && <LessonScreen day={day} dayIndex={dayIndex} setDayIndex={setDayIndex} selectedKid={selectedKid} completed={completed} stats={stats} activeTab={activeTab} setActiveTab={setActiveTab} markComplete={markComplete} addScore={addScore} reset={reset} nextDay={nextDay} prevDay={prevDay}/>}      
      {screen === 'tv' && <TVScreen day={day} tvStep={tvStep} setTvStep={setTvStep} nextDay={nextDay} prevDay={prevDay} markComplete={markComplete} selectedKid={selectedKid} stats={stats}/>}      
      {screen === 'parent' && <ParentScreen stats={stats} completed={completed} scores={scores} reset={reset}/>}    
    </main>
  </div>;
}

function TopBar({online, selectedKid, setSelectedKid, screen, setScreen}){
  return <header className="topbar"><button className="brand" onClick={() => setScreen('home')}><span className="brandIcon"><Sparkles size={26}/></span><span><b>Reading Kingdom + Math Adventure</b><small>TV-ready PWA for Sai Shyam and Sai Ram</small></span></button><div className="topActions">{!online && <span className="offline"><WifiOff size={16}/> Offline</span>}{kids.map(k => <button key={k} onClick={() => setSelectedKid(k)} className={selectedKid===k?'pill active':'pill'}>{k}</button>)}<Nav active={screen==='lesson'} onClick={()=>setScreen('lesson')} icon={<BookOpen size={17}/>} label="Lesson"/><Nav active={screen==='tv'} onClick={()=>setScreen('tv')} icon={<Gamepad2 size={17}/>} label="TV Mode"/><Nav active={screen==='parent'} onClick={()=>setScreen('parent')} icon={<Home size={17}/>} label="Parent"/></div></header>;
}
function Nav({active,onClick,icon,label}){ return <button onClick={onClick} className={active?'nav active':'nav'}>{icon}{label}</button>; }
function HomeScreen({stats,setScreen,day}){ return <div className="homeGrid"><section className="hero"><p className="eyebrow">Today's Mission</p><h1>Day {day.day}: {day.title}</h1><p className="lead">{day.theme}</p><div className="actionGrid"><button className="bigAction blue" onClick={()=>setScreen('lesson')}><BookOpen size={36}/><b>Start Lesson</b><span>Reading, writing and maths</span></button><button className="bigAction pink" onClick={()=>setScreen('tv')}><Gamepad2 size={36}/><b>Open TV Mode</b><span>Large screen, remote friendly</span></button></div></section><section className="garden"><Sprout size={54}/><h2>Twin Garden</h2><p>Complete lessons for both twins to grow the garden.</p><div className="bigNumber">{stats.teamDays}/30</div><div className="kidStats">{kids.map(k=><div key={k}><b>{k}</b><strong>{stats.perKid[k]}</strong></div>)}</div></section></div>; }
function LessonScreen(props){ const {day, dayIndex, setDayIndex, selectedKid, completed, stats, activeTab, setActiveTab, markComplete, addScore, reset, nextDay, prevDay} = props; const tabs=[['reading','Read',BookOpen],['writing','Write',Pencil],['math','Math',Calculator],['challenge','Twin',Users]]; return <div className="lessonGrid"><aside className="map"><div className="mapHead"><h2>30-Day Map</h2><button onClick={reset}><RotateCcw size={20}/></button></div><div className="days">{monthPlan.map((d,i)=>{const done=kids.every(k=>completed[`${k}-${d.day}`]); return <button key={d.day} onClick={()=>setDayIndex(i)} className={i===dayIndex?'dayBtn current':done?'dayBtn done':'dayBtn'}>{done?'✓':d.day}</button>})}</div></aside><section className="lessonCard"><div className="lessonHeader"><div><small>Day {day.day}</small><h1>{day.title}</h1><p>{day.theme}</p></div><button className="voice" onClick={()=>speak(`Day ${day.day}. ${day.title}. ${day.theme}`)}><Volume2/> Voice</button></div><div className="tabs">{tabs.map(([id,label,Icon])=><button key={id} onClick={()=>setActiveTab(id)} className={activeTab===id?'tab active':'tab'}><Icon size={22}/>{label}</button>)}</div><div className="panel">{activeTab==='reading' && <Reading items={day.reading}/>} {activeTab==='writing' && <Writing words={day.writing}/>} {activeTab==='math' && <MathQuiz questions={day.math} addScore={addScore}/>} {activeTab==='challenge' && <Challenge day={day}/>}</div><div className="bottomBar"><button onClick={prevDay} className="secondary"><ChevronLeft/>Previous</button><span><b>{selectedKid}</b>: {stats.perKid[selectedKid]} days. Team garden: {stats.teamDays}/30.</span><div><button onClick={markComplete} className="complete"><CheckCircle2/>Complete</button><button onClick={nextDay} className="primary">Next<ChevronRight/></button></div></div></section></div>; }
function Reading({items}){ return <div className="activity blueLight"><h2>Reading Quest</h2><p>Tap a word to hear it. Read aloud together.</p><div className="cards">{items.map((item,i)=><button key={item+i} onClick={()=>speak(item)} className="wordCard"><small>{i+1}.</small>{item}</button>)}</div></div>; }
function Writing({words}){ const [text,setText]=useState(''); return <div className="activity pinkLight"><h2>Writing Quest</h2><p>Copy the word or sentence. On TV, write in notebook. On tablet, type here too.</p><div className="cards">{words.map(w=><button key={w} onClick={()=>speak(w)} className="wordCard">{w}</button>)}</div><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Child can type/copy here..." /></div>; }
function MathQuiz({questions,addScore}){ const [answers,setAnswers]=useState({}); return <div className="activity greenLight"><h2>Math Quest</h2><p>Choose the correct answer. Each correct answer gives stars.</p>{questions.map((q,idx)=>{const selected=answers[idx]; const correct=selected===q.a; return <div className="question" key={idx}><button className="qText" onClick={()=>speak(q.q)}><Volume2 size={20}/>{q.q}</button><div className="options">{q.options.map(opt=><button key={opt} onClick={()=>{setAnswers(p=>({...p,[idx]:opt})); if(opt===q.a && selected!==q.a) addScore(5); speak(opt===q.a?'Correct!':'Try again');}} className={selected===opt?(correct?'option correct':'option wrong'):'option'}>{opt}</button>)}{selected && (correct?<span className="feedback ok"><CheckCircle2/>Correct</span>:<span className="feedback bad"><XCircle/>Try again</span>)}</div></div>})}</div>; }
function Challenge({day}){ return <div className="activity purpleLight"><h2>Twin Team Challenge</h2><p className="challengeText">{day.challenge}</p><button className="primary" onClick={()=>speak(day.challenge)}><Volume2/>Read Challenge</button><div className="reward"><small>Reward Unlock</small><b>🏆 {day.reward}</b></div></div>; }
function TVScreen({day,tvStep,setTvStep,nextDay,prevDay,markComplete,selectedKid,stats}){ const slides=[{title:'Read the word',content:day.reading[0]},{title:'Read the word',content:day.reading[1]||day.reading[0]},{title:'Read the sentence',content:day.sentence},{title:'Solve this',content:day.math[0].q,answer:day.math[0].a},{title:'Twin Challenge',content:day.challenge}]; const slide=slides[tvStep%slides.length]; return <div className="tv"><div className="tvTop"><div><p>Day {day.day} - {day.title}</p><h1>TV Mode</h1></div><div className="learner"><small>Current Learner</small><b>{selectedKid}</b></div></div><div className="tvGrid"><section className="tvSlide"><p>{slide.title}</p><button onClick={()=>speak(slide.content)}>{slide.content}</button>{slide.answer && <span>Parent hint: answer is {slide.answer}</span>}<div><button onClick={()=>speak(slide.content)} className="tvSmall"><Volume2/>Speak</button><button onClick={()=>alert('Voice check placeholder: Web Speech Recognition can be added in the next version on supported browsers.')} className="tvSmall"><Mic/>Read Aloud</button></div></section><aside className="remote"><h2>Remote Controls</h2><p>Use TV remote arrows/enter or these buttons.</p><button onClick={()=>setTvStep(s=>Math.max(0,s-1))}><ChevronLeft/>Previous Slide</button><button onClick={()=>setTvStep(s=>s+1)}>Next Slide<ChevronRight/></button><button onClick={prevDay}>Previous Day</button><button onClick={nextDay}>Next Day</button><button onClick={markComplete} className="green"><CheckCircle2/>Complete</button><div className="gardenMini">🌱 {stats.teamDays}/30</div></aside></div></div>; }
function ParentScreen({stats, completed, scores, reset}){ const total=kids.length*monthPlan.length; const done=Object.keys(completed).length; const quiz=Object.values(scores).reduce((a,b)=>a+Number(b||0),0); return <div className="parent"><div className="parentHead"><div><p className="eyebrow">Parent Dashboard</p><h1>Progress Report</h1></div><button onClick={reset} className="danger"><RotateCcw/>Reset App</button></div><div className="statGrid"><Stat title="Total Completion" value={`${done}/${total}`} icon={<CheckCircle2/>}/><Stat title="Team Garden" value={`${stats.teamDays}/30`} icon={<Sprout/>}/><Stat title="Stars" value={stats.totalStars} icon={<Star/>}/><Stat title="Math Quiz Points" value={quiz} icon={<Calculator/>}/></div><div className="kidProgress">{kids.map(k=><div key={k}><h2>{k}</h2><p>Completed {stats.perKid[k]} of 30 days.</p><div className="bar"><span style={{width:`${(stats.perKid[k]/30)*100}%`}}/></div></div>)}</div><div className="tip"><h2>TV Setup Tip</h2><p>Deploy this React app to Netlify, Vercel or GitHub Pages, then open the URL in the Hisense TV browser. Use TV Mode for large words, sentences and math prompts.</p></div></div>; }
function Stat({title,value,icon}){ return <div className="stat"><span>{icon}</span><small>{title}</small><b>{value}</b></div>; }