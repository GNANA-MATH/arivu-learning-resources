/* ARIVU resource catalogue — GNANA-MATH */
(() => {
  "use strict";
  const BASE = "https://gnana-math.github.io/arivu-learning-resources/";
  const resources = [
    {title:"The Mathematics Behind Elevators",category:"article",folder:"articles",file:"mathematics-behind-elevators.html",topic:"Engineering systems",description:"Explore the mathematical ideas behind elevator motion, control and design."},
    {title:"Balancing the Impossible: A State-Space Controller in Action",category:"article",folder:"articles",file:"balancing-the-impossible-state-space-control.html",topic:"Control systems",description:"A visual introduction to balancing, state-space modelling and feedback control."},
    {title:"The Induction Cooktop: Faraday, Skin Effect and the Heat Equation",category:"article",folder:"articles",file:"induction-cooktop-heat-transfer.html",topic:"Electromagnetics",description:"Connect electromagnetic induction and heat transfer in an everyday appliance."},
    {title:"Does Food in an Air Fryer Reach the Set Temperature?",category:"article",folder:"articles",file:"air-fryer-transient-heat-transfer.html",topic:"Heat transfer",description:"Investigate transient heating through a mathematical model of an air fryer."},
    {title:"Eight Algorithms in Under a Minute",category:"article",folder:"articles",file:"eight-machine-learning-algorithms.html",topic:"AI & mathematics",description:"A concise visual introduction to eight machine-learning algorithms."},
    {title:"Grad, Div, Curl",category:"article",folder:"articles",file:"gradient-divergence-curl.html",topic:"Vector calculus",description:"Understand three central vector-calculus operators and their meanings."},
    {title:"How Does an Ultrasonic Sensor Measure Distance Without Touching an Object?",category:"article",folder:"articles",file:"ultrasonic-sensor-wave-equation-fourier-series.html",topic:"Waves & signals",description:"Explore wave equations and Fourier ideas through ultrasonic distance measurement."},
    {title:"Three Theorems That Turn Fields into Engineering Design",category:"article",folder:"articles",file:"three-theorems-engineering-design.html",topic:"Vector calculus",description:"See how mathematical theorems support practical engineering design."},
    {title:"Waves and Heat: Three PDE Models Behind Everyday Engineering",category:"article",folder:"articles",file:"waves-and-heat-pde-models.html",topic:"Partial differential equations",description:"Discover three PDE models used to describe waves, heat and engineering phenomena."},
    {title:"Why Is an Iron’s Tip Cooler than Its Heel?",category:"article",folder:"articles",file:"heat-equation-household-appliances.html",topic:"Heat equation",description:"Use heat-transfer reasoning to understand temperature variation in an iron."},
    {title:"கணக்கில் புலி · The Tiger and the Professor",category:"article",folder:"articles",file:"kanakkil-puli-tiger-and-professor.html",topic:"Mathematical modelling",description:"A bilingual mathematical story connecting distance, route planning and weighted shortest paths."},
    {title:"Eigenvalues and Eigenvectors — Cheatsheet",category:"quick-reference",folder:"cheatsheets",file:"GNANA_Eigenvalues_Eigenvectors_Cheatsheet.docx",topic:"Linear algebra",description:"A concise reference for eigenvalues, eigenvectors and related procedures.",format:"DOCX"},
    {title:"Fourier Series & Transform — Visual Quick Reference",category:"quick-reference",folder:"cheatsheets",file:"GNANA_MATH_Fourier_Series_Transform_Visual_Quick_Reference_V2.pdf",topic:"Fourier analysis",description:"Visual revision support for Fourier series and Fourier transforms.",format:"PDF"},
    {title:"Higher-Order Differential Equations — Unified Quick Reference",category:"quick-reference",folder:"cheatsheets",file:"GNANA_MATH_Higher_Order_Differential_Equations_Unified_Quick_Reference.pdf",topic:"Differential equations",description:"A unified reference for methods and results in higher-order differential equations.",format:"PDF"},
    {title:"Numerical Integration — Cheatsheet",category:"quick-reference",folder:"cheatsheets",file:"GNANA_MATH_Numerical_Integration_Cheatsheet.pdf",topic:"Numerical methods",description:"Quick reference for numerical integration methods.",format:"PDF"},
    {title:"Probability Distributions — Visual Quick Reference",category:"quick-reference",folder:"cheatsheets",file:"GNANA_MATH_Probability_Distributions_Visual_Quick_Reference_CHEATSHEET_09.pdf",topic:"Probability",description:"Visual summary of important probability distributions.",format:"PDF"},
    {title:"Vector Calculus — Unified Quick Reference",category:"quick-reference",folder:"cheatsheets",file:"GNANA_MATH_Vector_Calculus_Unified_Quick_Reference.pdf",topic:"Vector calculus",description:"A compact reference for key vector-calculus concepts and results.",format:"PDF"},
    {title:"Z-Transform — Visual Quick Reference",category:"quick-reference",folder:"cheatsheets",file:"GNANA_MATH_Z_Transform_Visual_Quick_Reference_CHEATSHEET_08.pdf",topic:"Transforms",description:"Visual revision guide for the Z-transform.",format:"PDF"},
    {title:"Laplace Transformation — Cheatsheet",category:"quick-reference",folder:"cheatsheets",file:"Laplace_Transformation_Cheatsheet.docx",topic:"Laplace transforms",description:"A quick-reference document for Laplace transformation.",format:"DOCX"},
    {title:"Engineering Laplace Transforms — eBook",category:"handbook",folder:"handbooks",file:"Engineering_Laplace_Transforms_eBook.pdf",topic:"Laplace transforms",description:"A structured learning guide to concepts, methods and engineering applications.",format:"PDF"},
    {title:"Probability for Computer Engineers — eBook",category:"handbook",folder:"handbooks",file:"Probability_for_Computer_Engineers_eBook.pdf",topic:"Probability",description:"An engineering-oriented introduction to probability, events, conditional probability and Bayes’ theorem.",format:"PDF"},
    {title:"Eigenvalues and Eigenvectors — ISTTPAPGSR Lesson Plan",category:"lesson-plan",folder:"lesson-plans",file:"Eigenvalues_Eigenvectors_ISTTPAPGSR_Lesson_Plan.pdf",topic:"Linear algebra",description:"A structured lesson plan using the ten-stage ISTTPAPGSR framework.",format:"PDF"},
    {title:"Initial Value Problems — ISTTPAPGSR Lesson Plan",category:"lesson-plan",folder:"lesson-plans",file:"Initial_Value_Problems_ISTTPAPGSR_Lesson_Plan.pdf",topic:"Differential equations",description:"A structured teaching plan for initial value problems.",format:"PDF"},
    {title:"Engineering Mathematics Quiz — Offline",category:"quiz",folder:"quizzes",file:"Engineering_Math_Quiz_Offline.html",topic:"Engineering mathematics",description:"An offline quiz resource for Engineering Mathematics.",format:"HTML"},
    {title:"Round 1 — Rapid Fire",category:"quiz",folder:"quizzes",file:"round1_rapid_fire.html",topic:"Group activity",description:"A quick-response classroom round to encourage recall and participation.",format:"HTML"},
    {title:"Round 2 — Treasure Hunt",category:"quiz",folder:"quizzes",file:"round2_treasure_hunt.html",topic:"Group activity",description:"A collaborative mathematical treasure-hunt activity.",format:"HTML"},
    {title:"Round 3 — Guess the Concept",category:"quiz",folder:"quizzes",file:"round3_guess_the_concept.html",topic:"Group activity",description:"Identify mathematical ideas from clues and prompts.",format:"HTML"},
    {title:"Round 4 — Maths Charades",category:"quiz",folder:"quizzes",file:"round4_maths_charades.html",topic:"Group activity",description:"A participatory activity for communicating mathematical concepts.",format:"HTML"},
    {title:"Round 5 — Relay Race",category:"quiz",folder:"quizzes",file:"round5_relay_race.html",topic:"Group activity",description:"A team-based relay activity built around mathematical problem solving.",format:"HTML"},
    {title:"Round 6 — Missing Concept",category:"quiz",folder:"quizzes",file:"round6_missing_concept.html",topic:"Group activity",description:"A classroom challenge focused on recognising missing mathematical concepts.",format:"HTML"}
  ];
  const labels={all:"All learning resources",article:"Visual articles","quick-reference":"Quick references",handbook:"Handbooks & e-books","lesson-plan":"Lesson plans",quiz:"Quizzes & activities"};
  const icons={article:"◈","quick-reference":"⌘",handbook:"▤","lesson-plan":"▧",quiz:"✳"};
  const grid=document.getElementById("resourceGrid"),search=document.getElementById("searchInput"),filters=document.getElementById("filterRow");
  const resultCount=document.getElementById("resultCount"),resultsLabel=document.getElementById("resultsLabel"),emptyState=document.getElementById("emptyState");
  let activeFilter="all";

  // Construct a valid Pages URL by encoding the filename as one path segment.
  function resourceUrl(item){return BASE+item.folder+"/"+encodeURIComponent(item.file);}
  // Create cards with DOM text nodes so catalogue content is not interpreted as HTML.
  function createCard(item){
    const card=document.createElement("article");card.className="resource-card";
    const top=document.createElement("div");top.className="card-top";
    const icon=document.createElement("span");icon.className="resource-icon";icon.setAttribute("aria-hidden","true");icon.textContent=icons[item.category]||"•";
    const type=document.createElement("span");type.className="resource-type";type.textContent=item.format||labels[item.category];top.append(icon,type);
    const title=document.createElement("h3");title.textContent=item.title;
    const description=document.createElement("p");description.textContent=item.description;
    const bottom=document.createElement("div");bottom.className="card-bottom";
    const topic=document.createElement("span");topic.className="topic-tag";topic.textContent=item.topic;
    const link=document.createElement("a");link.className="card-link";link.href=resourceUrl(item);link.textContent=(item.category==="article"||item.category==="quiz")?"Open resource ↗":"View / Download ↗";link.target="_blank";link.rel="noopener";
    bottom.append(topic,link);card.append(top,title,description,bottom);return card;
  }
  // Apply the category and free-text search filters to the full resource catalogue.
  function renderResources(){
    const query=search.value.trim().toLocaleLowerCase();
    const filtered=resources.filter(item=>{
      const categoryMatch=activeFilter==="all"||item.category===activeFilter;
      const searchable=[item.title,item.topic,item.description,item.format||""].join(" ").toLocaleLowerCase();
      return categoryMatch&&searchable.includes(query);
    });
    grid.replaceChildren(...filtered.map(createCard));resultCount.textContent=filtered.length+(filtered.length===1?" resource":" resources");
    resultsLabel.textContent=query?"Search results":labels[activeFilter];emptyState.hidden=filtered.length!==0;grid.hidden=filtered.length===0;
  }
  // Keep filter-chip state accessible and refresh the visible results.
  function setFilter(category){
    activeFilter=labels[category]?category:"all";
    filters.querySelectorAll(".filter-chip").forEach(button=>{const selected=button.dataset.filter===activeFilter;button.classList.toggle("active",selected);button.setAttribute("aria-pressed",String(selected));});
    renderResources();
  }
  // Show four quick-reference items as a visual introduction to that collection.
  function renderQuickHighlights(){
    const container=document.getElementById("quickHighlights");
    resources.filter(item=>item.category==="quick-reference").slice(0,4).forEach((item,index)=>{
      const card=document.createElement("article");card.className="mini-card";
      const number=document.createElement("span");number.textContent="REFERENCE 0"+(index+1);
      const title=document.createElement("h3");title.textContent=item.title;
      const link=document.createElement("a");link.href=resourceUrl(item);link.target="_blank";link.rel="noopener";link.textContent="Open reference ↗";
      card.append(number,title,link);container.append(card);
    });
  }

  // Render the complete visual-article collection below the compact section banner.
  function renderVisualArticles(){
    const container=document.getElementById("visualArticleGrid");
    resources.filter(item=>item.category==="article").forEach((item,index)=>{
      const card=document.createElement("article");card.className="visual-article-card";
      const number=document.createElement("span");number.className="article-number";number.textContent="VISUAL ARTICLE "+String(index+1).padStart(2,"0");
      const title=document.createElement("h4");title.textContent=item.title;
      const description=document.createElement("p");description.textContent=item.description;
      const link=document.createElement("a");link.href=resourceUrl(item);link.target="_blank";link.rel="noopener";link.textContent="Read article ↗";
      card.append(number,title,description,link);container.append(card);
    });
  }

  // Draw rotating Fourier harmonics (epicycles) and their accumulated waveform.
  function initialiseFourierAnimation(){
    const canvas=document.getElementById("fourierCanvas");
    const toggle=document.getElementById("fourierToggle");
    const status=document.getElementById("fourierStatus");
    if(!canvas||!toggle||!status)return;
    const context=canvas.getContext("2d");
    const harmonics=[1,3,5,7,9];
    const amplitudes=harmonics.map(n=>1/n);
    let phase=0,playing=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame=0,lastTime=0,viewWidth=700,viewHeight=245;
    const history=[];

    // Resize the canvas sharply for Retina displays while keeping CSS dimensions responsive.
    function resizeCanvas(){
      const bounds=canvas.getBoundingClientRect();
      const ratio=Math.min(window.devicePixelRatio||1,2);
      viewWidth=Math.max(320,bounds.width);
      viewHeight=Math.max(180,bounds.height);
      canvas.width=Math.round(viewWidth*ratio);
      canvas.height=Math.round(viewHeight*ratio);
      context.setTransform(ratio,0,0,ratio,0,0);
      drawFrame();
    }

    // Draw the rotating-vector chain on the left and the generated periodic wave on the right.
    function drawFrame(){
      const w=viewWidth,h=viewHeight;
      context.clearRect(0,0,w,h);
      const compact=w<480;
      const originX=compact?w*.25:w*.22;
      const originY=h*.5;
      const scale=Math.min(h*.30,w*.105);
      const waveX=w*.48;
      const waveWidth=w-waveX-12;
      context.lineWidth=1;
      context.strokeStyle="rgba(255,255,255,.16)";
      context.beginPath();context.moveTo(8,originY);context.lineTo(w-8,originY);context.stroke();
      let x=originX,y=originY;
      harmonics.forEach((n,index)=>{
        const radius=scale*amplitudes[index]*1.55;
        context.beginPath();context.arc(x,y,radius,0,Math.PI*2);
        context.strokeStyle="rgba(230,189,105,"+(0.5-index*.065)+")";context.lineWidth=1;context.stroke();
        const angle=phase*n;
        const nextX=x+radius*Math.cos(angle);
        const nextY=y-radius*Math.sin(angle);
        context.beginPath();context.moveTo(x,y);context.lineTo(nextX,nextY);
        context.strokeStyle=index===0?"#e6bd69":"#8ed0c1";context.lineWidth=2.1;context.stroke();
        context.beginPath();context.arc(nextX,nextY,3.2,0,Math.PI*2);
        context.fillStyle="#fff";context.fill();
        x=nextX;y=nextY;
      });
      context.beginPath();context.moveTo(x,y);context.lineTo(waveX,y);
      context.strokeStyle="#e6bd69";context.lineWidth=1.4;context.stroke();
      history.unshift(y);
      if(history.length>waveWidth)history.pop();
      context.beginPath();
      history.forEach((value,index)=>{
        const px=waveX+index;
        const py=originY-(value-originY)*1.15;
        if(index===0)context.moveTo(px,py);else context.lineTo(px,py);
      });
      context.strokeStyle="#8ed0c1";context.lineWidth=2.5;context.stroke();
      context.fillStyle="rgba(255,255,255,.72)";
      context.font="10px DM Sans, sans-serif";
      context.fillText("ROTATING HARMONICS",8,15);
      context.fillText("SUM WAVE",waveX,15);
    }

    // Advance phase at a time-based rate so the animation remains smooth across displays.
    function animate(timestamp){
      if(!playing)return;
      if(lastTime)phase+=(timestamp-lastTime)*.00065;
      lastTime=timestamp;
      drawFrame();
      animationFrame=requestAnimationFrame(animate);
    }
    function start(){if(playing)return;playing=true;lastTime=0;toggle.textContent="Pause animation";status.textContent="Animation running";animationFrame=requestAnimationFrame(animate);}
    function pause(){playing=false;cancelAnimationFrame(animationFrame);toggle.textContent="Play animation";status.textContent="Animation paused";}
    toggle.addEventListener("click",()=>playing?pause():start());
    if("ResizeObserver"in window)new ResizeObserver(resizeCanvas).observe(canvas);else window.addEventListener("resize",resizeCanvas);
    resizeCanvas();
    if(playing){toggle.textContent="Pause animation";status.textContent="Animation running";animationFrame=requestAnimationFrame(animate);}
    else{toggle.textContent="Play animation";status.textContent="Paused for reduced-motion preference";}
  }

  filters.addEventListener("click",event=>{const button=event.target.closest("[data-filter]");if(button)setFilter(button.dataset.filter);});
  search.addEventListener("input",renderResources);
  document.getElementById("clearSearch").addEventListener("click",()=>{search.value="";setFilter("all");search.focus();});
  document.querySelectorAll("[data-jump-filter]").forEach(link=>link.addEventListener("click",()=>setFilter(link.dataset.jumpFilter)));
  // Mobile navigation toggle; close the menu after a navigation choice.
  const menuToggle=document.getElementById("menuToggle"),primaryNav=document.getElementById("primaryNav");
  menuToggle.addEventListener("click",()=>{const open=primaryNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
  primaryNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{primaryNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
  // Command/Ctrl + K moves keyboard users directly to resource search.
  document.addEventListener("keydown",event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();search.focus();}});
  document.getElementById("year").textContent=new Date().getFullYear();
  const categoryCount=category=>resources.filter(resource=>resource.category===category).length;
  document.getElementById("statTotal").textContent=resources.length;
  document.getElementById("statArticles").textContent=categoryCount("article");
  document.getElementById("statReferences").textContent=categoryCount("quick-reference");
  document.getElementById("statTeaching").textContent=resources.filter(resource=>["handbook","lesson-plan","quiz"].includes(resource.category)).length;
  renderQuickHighlights();renderResources();renderVisualArticles();initialiseFourierAnimation();
})();