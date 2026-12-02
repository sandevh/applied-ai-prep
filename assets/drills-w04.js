/* Week 4 practice: classify-this drills (answers typed as numbers) plus the two small calculations from the lessons */
(function(){
const R=window.DrillR; const {int,pick,f,k}=R;

/* ---------- environment bank: 1 = the easy answer, 0 = the hard answer ---------- */
const PROPS=[
  {k:"fully observable (1) or partially (0)", one:"fully observable", zero:"partially observable"},
  {k:"deterministic (1) or stochastic (0)", one:"deterministic", zero:"stochastic"},
  {k:"episodic (1) or sequential (0)", one:"episodic", zero:"sequential"},
  {k:"static (1) or dynamic (0)", one:"static", zero:"dynamic"},
  {k:"discrete (1) or continuous (0)", one:"discrete", zero:"continuous"},
  {k:"single-agent (1) or multi-agent (0)", one:"single-agent", zero:"multi-agent"},
];
const ENV=[
 {n:"Solving a crossword", v:[1,1,0,1,1,1], why:["the whole grid and all the clues are in front of you","writing a word in does exactly that","each word you fill in limits the words that cross it","the puzzle waits while you think","a fixed number of squares and letters","nobody plays against you"]},
 {n:"Playing chess without a clock", v:[1,1,0,1,1,0], why:["you see the whole board","a move puts the piece exactly where you chose","every move changes the rest of the game","with no clock, the board doesn't change while you think","64 squares and a finite list of legal moves","there is an opponent"]},
 {n:"Playing poker", v:[0,0,0,1,1,0], why:["the other players' cards are hidden","the shuffle decides which cards come","bets and cards build on each other through the hand","nothing changes while a player decides","a finite set of cards and bets","there are opponents"]},
 {n:"Playing backgammon", v:[1,0,0,1,1,0], why:["the whole board is visible","dice decide which moves are possible","each move affects the rest of the game","the board waits while you think","a finite number of points and checkers","there is an opponent"]},
 {n:"Driving a taxi in a city", v:[0,0,0,0,0,0], why:["you can't see round corners or into other drivers' heads","roads can be icy, other drivers unpredictable","every manoeuvre affects what happens next","traffic keeps moving while you decide","speed, position and steering angle can be any value","there are other drivers and pedestrians"]},
 {n:"A robot sorting parts on a conveyor belt", v:[0,0,1,0,0,1], why:["its camera can't always see everything about a part","parts can slip or arrive at odd angles","each part is a separate decision that doesn't affect the next","the belt keeps moving while it decides","positions and angles can be any value","no other agent is involved"]},
 {n:"Playing tennis", v:[0,0,0,0,0,0], why:["you can't see the opponent's plan or the exact spin","wind and the net change where the ball lands","fatigue, the score and confidence carry over between points","the ball and opponent keep moving while you decide","positions and speeds can be any value","there is an opponent"]},
 {n:"Solving a Sudoku", v:[1,1,0,1,1,1], why:["you see the whole grid","writing a digit does exactly that","earlier digits limit later ones","the puzzle waits for you","81 cells and 9 digits","nobody plays against you (the lecture's own single-agent example)"]},
 {n:"Playing noughts and crosses", v:[1,1,0,1,1,0], why:["you see the whole grid","a move does exactly what you chose","each move affects the rest of the game","the grid waits while you think","9 squares","there is an opponent"]},
 {n:"A medical diagnosis system", v:[0,0,0,0,0,1], why:["it can't see inside the patient directly; tests show only part of the picture","patients respond to treatment in uncertain ways","each test and treatment affects what happens next","the patient's condition keeps changing while it decides","measurements like temperature and blood pressure are continuous","the patient isn't trying to win against it, so it's treated as single-agent"]},
 {n:"The two-square vacuum that only senses its own square", v:[0,1,0,1,1,1], why:["it can't see whether the other square is dirty","Suck always cleans, Left and Right always move","what it does now affects what it needs to do later","dirt doesn't appear while it thinks","2 squares, 4 actions","it's alone"]},
 {n:"A program solving a Rubik's cube", v:[1,1,0,1,1,1], why:["all six faces are known","a twist always produces the same result","each twist changes what you need to do next","the cube waits for you","a finite number of positions and twists","no opponent"]},
 {n:"Controlling an oil refinery", v:[0,0,0,0,0,1], why:["sensors only show some of what happens inside the pipes and tanks","chemical processes vary unpredictably","each adjustment affects what happens later","the process keeps running while the controller decides","temperatures, pressures and flows are continuous","no other agent is competing"]},
 {n:"An interactive English tutor", v:[0,0,0,0,1,0], why:["it can't see what the student really understands","students answer unpredictably","each exercise builds on the last","the student acts in real time","it deals in words and exercises, which are countable","the student is a second agent"]},
 {n:"Playing Scrabble", v:[0,0,0,1,1,0], why:["you can't see your opponent's tiles","the tiles you draw are random","each word changes what's possible later","the board waits while you think","a fixed board and a fixed set of tiles","there is an opponent"]},
];

/* ---------- PEAS bank: 1 = P, 2 = E, 3 = A, 4 = S ---------- */
const L=["","P (performance measure)","E (environment)","A (actuators)","S (sensors)"];
const PEAS=[
 ["self-driving taxi","safety",1,"it's a way of judging whether the taxi did well"],
 ["self-driving taxi","passenger comfort",1,"it's part of the score, not a device"],
 ["self-driving taxi","the roads and motorways",2,"they're the world the taxi works in"],
 ["self-driving taxi","pedestrians",2,"they're part of the world outside the taxi"],
 ["self-driving taxi","the steering",3,"it changes the world (the car's direction): an effect going out"],
 ["self-driving taxi","the brake",3,"it changes the car's speed: an effect going out"],
 ["self-driving taxi","the horn",3,"it makes a sound other people hear: an effect going out"],
 ["self-driving taxi","the screen showing the route to the passenger",3,"it puts information out to the passenger"],
 ["self-driving taxi","the cameras",4,"they bring pictures in"],
 ["self-driving taxi","the GPS",4,"it brings in the car's position"],
 ["self-driving taxi","the accelerometers",4,"they measure speeding up and slowing down: information in"],
 ["self-driving taxi","the keyboard where the passenger types a destination",4,"the taxi reads what is typed: information in"],
 ["online shopping bot","a low price for the right item",1,"it's what success looks like"],
 ["online shopping bot","the shopping websites and sellers",2,"they're the world the bot works in"],
 ["online shopping bot","following a link",3,"it's something the bot does to change what happens"],
 ["online shopping bot","filling in an order form",3,"it's an action going out"],
 ["online shopping bot","displaying results to the user",3,"it puts information out"],
 ["online shopping bot","the HTML pages it reads",4,"reading pages is how it finds things out: information in"],
 ["chat assistant","accuracy and relevance of answers",1,"they're how we judge it"],
 ["chat assistant","user satisfaction",1,"it's part of the score"],
 ["chat assistant","its users",2,"they're part of the world it works in"],
 ["chat assistant","showing text to the user",3,"it's output going out"],
 ["chat assistant","plug-ins that query databases",3,"they're actions it takes on other systems"],
 ["chat assistant","the text and voice it receives",4,"they're its input"],
 ["part-sorting robot arm","percentage of parts in the correct bin",1,"it's the score"],
 ["part-sorting robot arm","the conveyor belt",2,"it's part of the world outside the arm"],
 ["part-sorting robot arm","the gripper",3,"it acts on the parts"],
 ["part-sorting robot arm","the camera",4,"it brings pictures in"],
 ["part-sorting robot arm","the joint-angle sensors",4,"they bring in the arm's own position"],
 ["robot vacuum","clean squares, minus energy used",1,"it's the score"],
 ["robot vacuum","the floor squares and the dirt",2,"they're the world it works in"],
 ["robot vacuum","the suction",3,"it changes the world (removes dirt)"],
 ["robot vacuum","the wheels",3,"they move the robot: an effect going out"],
 ["robot vacuum","the dirt sensor",4,"it brings information in"],
];

/* ---------- agent types: 1 simple reflex, 2 model-based, 3 goal-based, 4 utility-based, 5 learning ---------- */
const AT=["","simple reflex","model-based reflex","goal-based","utility-based","learning"];
const AGENTS=[
 ["A thermostat switches the heating on if the temperature is below 19°C and off otherwise. It has no memory.",1,"fixed if–then rules on the current reading, nothing else"],
 ["REFLEX-VACUUM-AGENT: if dirty, suck; else if in A, go right; else go left.",1,"condition–action rules on the current percept only"],
 ["An automatic door opens whenever its sensor detects movement right now.",1,"one rule on the current percept"],
 ["A vacuum remembers which squares it has already cleaned, and stops when its memory says every square is clean.",2,"it keeps internal state (memory) about squares it can't currently see"],
 ["A car keeps track of a vehicle that has moved into its blind spot, using how fast that vehicle was going when last seen.",2,"it uses a model of how the world changes to update its internal state"],
 ["A route planner is given a destination and searches for any sequence of roads that reaches it.",3,"it has a goal (reach the destination) and looks ahead; any route that reaches it counts"],
 ["A puzzle solver searches for a sequence of moves that reaches the solved position.",3,"a goal state plus search, with no score for how good a solution is"],
 ["A trading system chooses actions to maximise U = ExpectedReturn − RiskAversion × Risk.",4,"it maximises a number that trades off return against risk"],
 ["A self-driving car rates each route with one score combining safety, travel time, fuel and comfort, and picks the highest.",4,"a weighted score for how good each option is"],
 ["A film recommender scores each film as PredictedUserRating − w × ItemPopularity and shows the highest.",4,"a utility function balancing what you'll like against variety"],
 ["AlphaGo improves its strategy from the results of past games.",5,"it gets better from experience"],
 ["A spam filter updates its own rules every time a user marks an email as spam.",5,"it changes itself from feedback"],
];

/* ---------- learning-agent parts: 1 performance element, 2 critic, 3 learning element, 4 problem generator ---------- */
const LP=["","performance element","critic","learning element","problem generator"];
const PARTS=[
 ["Amazon's recommender suggests products and films to you.",1,"it's the part that acts"],
 ["Amazon's recommender judges its suggestions by your clicks and satisfaction.",2,"it judges how well things went"],
 ["Amazon's recommender learns from ratings, clicks and purchases.",3,"it changes the agent using feedback"],
 ["Amazon's recommender sometimes shows unusual items to discover new interests.",4,"it deliberately tries something new"],
 ["AlphaGo plays Go moves.",1,"acting"],
 ["AlphaGo judges its play by who won the game.",2,"judging against a fixed standard"],
 ["AlphaGo learns from past games through reinforcement learning and improves its strategies.",3,"changing the agent"],
 ["AlphaGo tries unusual moves in less-explored parts of the game.",4,"trying something new"],
 ["A student cook makes dinner.",1,"acting"],
 ["A friend tastes the food and says it's too salty.",2,"judging and giving feedback"],
 ["The student changes the recipe because of that comment.",3,"changing how the agent acts"],
 ["A friend suggests cooking a completely new dish this week.",4,"suggesting an experiment"],
];

/* ---------- problem types: 1 single-state, 2 sensorless, 3 contingency, 4 exploration ---------- */
const PT=["","single-state","sensorless (conformant)","contingency","exploration"];
const PROBS=[
 ["The world is deterministic and fully observable. The agent always knows which state it is in, and the solution is a fixed sequence of actions.",1,"it sees everything and actions always work"],
 ["Planning a drive on an accurate map whose roads never close, with a GPS that always shows where you are.",1,"fully observable and deterministic"],
 ["A vacuum with no sensors must clean every square, whatever square it starts in.",2,"no percepts, so one plan must work from every start"],
 ["The agent cannot sense anything. It needs one action sequence that reaches the goal from every possible start state.",2,"that's the definition of sensorless"],
 ["The world is nondeterministic and partially observable, so percepts give new information while the agent acts.",3,"the plan needs if–then branches"],
 ["A delivery robot's plan says: “if the door is locked, go round to the back entrance”.",3,"a contingent (branching) plan"],
 ["A robot is placed in a building it has never seen. It doesn't know what rooms exist until it moves around.",4,"the state space itself is unknown"],
 ["The agent doesn't know what states exist or what its actions do, so it must act to find out.",4,"unknown state space"],
];

window.DRILLS_W04=[

/* 1 ─ environment properties */
{ id:"w04-env", title:"Classify the environment",
  desc:"Six yes/no questions. Type <b>1</b> for the easy answer (fully observable, deterministic, episodic, static, discrete, single-agent) and <b>0</b> for the hard one.",
  gen(){
    const e=pick(ENV);
    return {
      q:`<p><b>${e.n}.</b> Classify its environment on all six properties.</p>`,
      fields:PROPS.map((p,i)=>({label:p.k,answer:e.v[i],tol:0})),
      sol:`<ol class="steps">${PROPS.map((p,i)=>`<li><b>${e.v[i]?p.one:p.zero} = ${e.v[i]}</b>: ${e.why[i]}.</li>`).join("")}</ol>`
    };
  }},

/* 2 ─ PEAS letter */
{ id:"w04-peas", title:"Which PEAS letter?",
  desc:"Type <b>1</b> for P (performance measure), <b>2</b> for E (environment), <b>3</b> for A (actuators), <b>4</b> for S (sensors). Information in = sensor; effects out = actuator.",
  gen(){
    const [ag,item,a,why]=pick(PEAS);
    return {
      q:`<p>For a <b>${ag}</b>, where does <b>${item}</b> belong?</p>`,
      fields:[{label:"letter (1–4)",answer:a,tol:0}],
      sol:`<p><b>${a} = ${L[a]}</b>, because ${why}.</p>`
    };
  }},

/* 3 ─ agent type */
{ id:"w04-agenttype", title:"Which kind of agent?",
  desc:"Type <b>1</b> simple reflex, <b>2</b> model-based reflex, <b>3</b> goal-based, <b>4</b> utility-based, <b>5</b> learning.",
  gen(){
    const [d,a,why]=pick(AGENTS);
    return {
      q:`<p>${d}</p><p>What kind of agent is this?</p>`,
      fields:[{label:"type (1–5)",answer:a,tol:0}],
      sol:`<p><b>${a} = ${AT[a]}</b>: ${why}.</p><p class="small muted">Ladder: rules only → + memory → + goal and look-ahead → + a number for how good → + improves itself.</p>`
    };
  }},

/* 4 ─ learning-agent part */
{ id:"w04-learnpart", title:"Which part of a learning agent?",
  desc:"Type <b>1</b> performance element (acts), <b>2</b> critic (judges), <b>3</b> learning element (changes), <b>4</b> problem generator (tries new things).",
  gen(){
    const [d,a,why]=pick(PARTS);
    return {
      q:`<p>${d}</p><p>Which part of a learning agent is this?</p>`,
      fields:[{label:"part (1–4)",answer:a,tol:0}],
      sol:`<p><b>${a} = ${LP[a]}</b>: ${why}.</p>`
    };
  }},

/* 5 ─ problem type */
{ id:"w04-probtype", title:"Which kind of problem?",
  desc:"Type <b>1</b> single-state, <b>2</b> sensorless (conformant), <b>3</b> contingency, <b>4</b> exploration.",
  gen(){
    const [d,a,why]=pick(PROBS);
    return {
      q:`<p>${d}</p><p>Which kind of problem is this?</p>`,
      fields:[{label:"type (1–4)",answer:a,tol:0}],
      sol:`<p><b>${a} = ${PT[a]}</b>: ${why}.</p>`
    };
  }},

/* 6 ─ counting states */
{ id:"w04-states", title:"Counting states in a vacuum world",
  desc:"A state records where the robot is and the condition of every square. Multiply the choices.",
  gen(){
    const n=int(2,6); const lv=Math.random()<0.35?3:2; const ans=n*lv**n;
    const cond=lv===2?"clean or dirty":"clean, dirty or very dirty";
    return {
      q:`<p>A vacuum world has <b>${n}</b> squares in a row. Each square is ${cond}. The robot is in exactly one square. How many states are there?</p>`,
      fields:[{label:"states",answer:ans,tol:0}],
      sol:`$$\\begin{aligned} \\text{robot positions} &= ${n} \\\\ \\text{square conditions} &= ${lv}^{${n}} = ${lv**n} \\\\ \\text{states} &= ${n}\\times ${lv**n} = ${ans} \\end{aligned}$$<p>Each of the ${n} squares has ${lv} conditions independently, so multiply ${lv} by itself ${n} times. Then multiply by the ${n} places the robot could be.</p>`,
      meta:{kind:"states",n,lv,ans}
    };
  }},

/* 7 ─ expected value: the rational choice */
{ id:"w04-expected", title:"The rational choice (expected value)",
  desc:"Expected value = each outcome × its probability, added up. A rational agent picks the best expected result, even though it can be unlucky.",
  gen(){
    let a,t1,t2,p,eb;
    do{ a=int(20,45); t1=int(10,a-3); t2=int(a+10,a+50); p=pick([0.1,0.2,0.25,0.3,0.4]); eb=R.r((1-p)*t1+p*t2,4); }while(Math.abs(eb-a)<0.5);
    const pick_=eb<a?2:1;
    return {
      q:`<p>The goal is to arrive as quickly as possible. <b>Route 1</b> always takes ${a} minutes. <b>Route 2</b> takes ${t1} minutes, except with probability ${p} it is delayed and takes ${t2} minutes.</p><p>Find the expected time of Route 2, and the route a rational agent picks (1 or 2).</p>`,
      fields:[{label:"expected time of Route 2",answer:eb},{label:"route",answer:pick_,tol:0}],
      sol:`$$\\begin{aligned} E &= ${R.r(1-p,2)}\\times ${t1} + ${p}\\times ${t2} \\\\ &= ${k(R.r((1-p)*t1,4))} + ${k(R.r(p*t2,4))} \\\\ &= ${k(eb)} \\end{aligned}$$<p>The probability of no delay is 1 − ${p} = ${R.r(1-p,2)}. Compare ${f(eb)} with ${a}: the smaller expected time wins, so the rational choice is <b>Route ${pick_}</b>.${pick_===2?" On a delayed day it will be late, and the choice was still rational.":""}</p>`,
      meta:{kind:"expected",a,t1,t2,p,eb,pick:pick_}
    };
  }},

/* 8 ─ utility-based choice */
{ id:"w04-utility", title:"A utility-based choice",
  desc:"Plug each option into the utility function, then pick the highest.",
  gen(){
    let ws,wt,sA,sB,hA,hB,uA,uB;
    do{ ws=pick([5,10,20]); wt=pick([1,2,3]); sA=R.dec(0.5,1,1); sB=R.dec(0.5,1,1); hA=int(1,5); hB=int(1,5); uA=R.r(ws*sA-wt*hA,4); uB=R.r(ws*sB-wt*hB,4); }while(Math.abs(uA-uB)<0.5||(sA===sB&&hA===hB));
    const best=uA>uB?1:2;
    return {
      q:`<p>A car rates routes with \\(U = ${ws}\\times\\text{safety} - ${wt}\\times\\text{hours}\\).</p><p>Route 1: safety ${sA}, ${hA} hours. Route 2: safety ${sB}, ${hB} hours.</p><p>Find both utilities and the route it picks (1 or 2).</p>`,
      fields:[{label:"U₁",answer:uA},{label:"U₂",answer:uB},{label:"route",answer:best,tol:0}],
      sol:`$$\\begin{aligned} U_1 &= ${ws}\\times ${sA} - ${wt}\\times ${hA} \\\\ &= ${k(R.r(ws*sA,4))} - ${wt*hA} = ${k(uA)} \\\\ U_2 &= ${ws}\\times ${sB} - ${wt}\\times ${hB} \\\\ &= ${k(R.r(ws*sB,4))} - ${wt*hB} = ${k(uB)} \\end{aligned}$$<p>The higher utility wins: <b>Route ${best}</b>.</p>`,
      meta:{kind:"utility",ws,wt,sA,sB,hA,hB,uA,uB,best}
    };
  }},
];
})();
