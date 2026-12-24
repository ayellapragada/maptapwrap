const $ = selector => document.querySelector(selector)
const article = $('article'), back = $('#back'), next = $('#next')
const front = $('#front'), card = $('section'), picker = $('select')
const farOrbit = $('#farOrbit'), nearOrbit = $('#nearOrbit')
const plane = $('#plane'), pin = $('#pin')
const phone = matchMedia('(max-width: 600px) and (orientation: portrait)')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const draw = createGlobe($('canvas'),land)
let stops = [], page = 0
let frame, turns = 0, latitude=20, longitude=-32
draw(latitude,longitude,false)

const flight = $('#flight'), wind = $('#wind')
const wakeFront = $('#wakeFront'), wakeBack = $('#wakeBack')

// Split the contrail at the horizon so it follows the jet behind the globe.
function trail(angle, speed) {
  let near = '', far = ''
  if(speed > .01){
    for(let i=0;i<=24;i++){
      const a = angle + .19 + i * speed * .082
      const point = (346*Math.cos(a)).toFixed(1)+' '+(86*Math.sin(a)).toFixed(1)
      if(Math.sin(a)>0) near += (near?'L':'M')+point
      else far += (far?'L':'M')+point
    }
  }
  wakeFront.setAttribute('d',near)
  wakeBack.setAttribute('d',far)
}

function fly(landing=false) {
  cancelAnimationFrame(frame)
  const start = performance.now()
  pin.setAttribute('visibility','hidden')
  const [,lat,lon] = places[page ? stops[page-1].city : "home"]
  const lat0 = latitude, lon0 = longitude
  let delta = ((lon-lon0)%360+360)%360
  if(delta<270) delta+=360
  if(landing) delta += 360
  const from = turns
  const to = Math.floor(from) + (landing ? 1.74 : 1) + (from % 1 > .65 ? 1 : 0)
  function tick(now) {
    const elapsed = now-start
    const t = motion.matches ? 1 : Math.min(1, Math.max(0,elapsed/(landing ? 1350 : 1250)))
    // Brief wind-up, fast crossing, then coast into the destination.
    const u = Math.max(0,(t-.1)/.9)
    const eased = t<.1 ? -.018*Math.sin(t*5*Math.PI) : 1-1.018*(1-u)**3*(1+3*u)
    const speed = 6.75*u*(1-u)**2
    const bank = Math.sin(t*2*Math.PI)*Math.sin(t*Math.PI)
    flight.style.transform = `rotate(${-19+bank*21}deg) scale(${1+.14*speed})`
    wind.setAttribute('opacity',speed)
    wind.setAttribute('transform','rotate('+(-210*eased)+')')
    turns = from + (to-from)*eased
    const angle = .58 - 2*Math.PI*turns
    const x = Math.cos(angle), y = Math.sin(angle)
    const heading = Math.atan2(-86*x,346*y)*180/Math.PI + 20.8
    const scale = .874 + .23*y + speed*(.2+.23*y)
    trail(angle,speed)
    latitude = lat0 + (lat-lat0)*u*u*(3-2*u)
    longitude = (lon0 + delta*eased)%360
    draw(latitude,longitude,t<1)
    plane.setAttribute('transform', 'translate('+346*x+' '+86*y+') rotate('+heading+') scale('+scale+') translate(-285 -49)')
    const orbit = y < 0 ? farOrbit : nearOrbit
    if (plane.parentNode !== orbit) orbit.append(plane)
    if(landing && t===1 && !motion.matches){
      // Leave the orbit on its left side and approach the destination from below.
      const descent = Math.min(1,(elapsed-1350)/360)
      const distance = (1-descent)**2
      plane.setAttribute('transform',`translate(${346*x*distance} ${86*y*distance}) rotate(${heading*distance-12*(1-distance)}) scale(${scale*distance}) translate(-285 -49)`)
      if(descent<1){
        frame = requestAnimationFrame(tick)
        return
      }
    }
    if (t < 1) frame = requestAnimationFrame(tick)
    else {
      turns = 0
      pin.setAttribute('visibility',page?'visible':'hidden')
      if(landing){
        article.classList.remove('airborne')
        article.classList.add('landed')
        flip(false)
      }
      plane.removeAttribute('transform')
    }
  }
  frame = requestAnimationFrame(tick)
}
const ink = (underline=false) => underline ? '<i class="underline"></i>' : `<svg class="ink" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
  <path pathLength="1" stroke-dasharray="1" d="M109 28 C83 -39 -23 -21 -15 58 S128 128 114 36 Q111 19 93 13"/></svg>`
const pen = text => text ? `<div class="pen">${text}</div>` : ''
const table = (rows,marked=[],head=[]) => `<table>
  ${head.length?'<thead><tr>'+head.map(h=>`<th>${h}</th>`).join('')+'</tr></thead>':''}
  <tbody>${rows.map((row,i)=>`<tr style="--row:${i}" class="${row[0]===picker.value?'me':''}">${row.map((v,j)=>
    `<td>${j && marked.includes(i)?`<span>${v}${ink()}</span>`:v}</td>`).join('')}</tr>`).join('')}</tbody></table>`

// Anchor the impressions around the caption, then scatter their arrival order.
const impressions = [
  [6,32],[15,39],[23,35],[36,23],[47,14],[57,22],[67,12],[70,25],
  [94,42],[80,41],[9,48],[20,52],[91,55],[5,60],[14,66],[23,63],
  [30,55],[38,57],[56,56],[64,52],[74,54],[82,62],[95,69],[5,72],
  [28,72],[36,68],[55,72],[65,66],[74,71],[57,7],[43,28],[86,73],[46,66]
]
function stampCloud(count) {
  return impressions.slice(0,count).map(([x,y],i)=>{
    const order = i===32 ? i : (i*13)%32
    const size = i===32 ? 12 : 5.4+(i*17%10)*.43
    const delay = order===32 ? 2.48 : .46+order*.083-order*order*.00094
    return `<b style="left:${x}%;top:${y}%;--size:${size}cqw;--tilt:${i*47%91-45}deg;--delay:${delay}s;z-index:${order}">99</b>`
  }).join('')
}
function celebration() {
  return '<div class="burst" aria-hidden="true">'+Array.from({length:32},(_,i)=>
    `<i style="--x:${(i%2?1:-1)*(4+i*23%41)}cqw;--rise:${22+i*13%29}cqw;--spin:${i*73%540+180}deg;--lag:${i%5*.036}s"></i>`
  ).join('')+'</div>'
}

function content(stop) {
  const player = players[picker.value]
  const caption = stop.caption ? `<p class="caption">${stop.caption}</p>` : ''
  switch(stop.type){
    case 'near':
      return caption + `<div class="nines" aria-hidden="true">${stampCloud(stop.count)}</div>` +
        `<div class="totals"><span>99 · ${stop.count} times</span><span>100 · ${player.perfect} times</span></div>`
    case 'country': {
      const {values,cities,name,average} = stop
      const perfect = values.filter(n=>n===100).length
      const summary = `<div class="average">${stop.city==='swift'?'<label>Your best country</label>':''}
        <strong>${name}</strong><b>${average}</b>
        <label>${values.length} guesses${perfect?' · '+perfect+' perfect':''}</label></div>`
      const range = stop.title==='Your most consistent country'
        ? `<label>Lowest ${Math.min(...values)} · Highest ${Math.max(...values)}</label>` : ''
      const rows = cities.map((city,i)=>[city,values[i]])
      const split = rows.length>7 ? Math.ceil(rows.length/2) : rows.length
      return summary + `<div class="visits">${table(rows.slice(0,split))}${split<rows.length?table(rows.slice(split)):''}</div>` + range
    }
    case 'ranking':
      return table(stop.rows)
    case 'first':
      return table([['Wins',player.wins],['Perfect guesses',player.perfect],['Highest score',player.cards.at(-1).total]])+pen('First in all three.')
    case 'streak':
      return table(stop.rows.map(([date,total])=>[date,total,'1st']),[],['','Score','Place'])+pen(stop.ink)
    case 'note':
      return `<p>${stop.body}</p><div class="pen">${stop.ink}${stop.ink?ink(true):''}</div>`
    case 'sheet':
      return table(stop.rows,stop.marked)+`<div class="total"><b>${stop.total}</b><label>${stop.label}</label>${pen(stop.ink)}</div>`
    case 'duel':
      return caption+`<div class="pairs">${stop.pairs.map(([name,n])=>`<div><label>${name}</label><b>${n}</b></div>`).join('')}</div>`+
        pen(stop.ink)
    case 'timeline':
      return caption+`<div class="track ${stop.points[0][0]?'dates':''}">${stop.points.map(([date,name,n],i)=>
        `<div style="--i:${i}" class="point ${n==='?'?'missed':''}"><div class="date">${date}</div><i></i>${name}<b>${n}</b></div>`).join('')}</div>`+pen(stop.ink)
    case 'comeback': {
      const final = [...stop.rows].sort((a,b)=>b[2]-a[2])
      return caption + '<table><thead><tr><th>Player</th><th>After 4</th><th>Nouméa ×3</th><th>Final</th></tr></thead><tbody>' +
        final.map((row,i)=>{
          const [name,before,total] = row
          return `<tr class="${name===picker.value?'me':''}" style="--start:${stop.rows.indexOf(row)-i}"><td>${name}</td><td>${before}</td><td>${(total-before)/3} × 3</td><td>${total}</td></tr>`
        }).join('')+'</tbody></table>'+pen(stop.ink)
    }
    case 'guests':
      return '<div class="boards">'+stop.days.map(day=>
        `<table><caption>${day.date}</caption><tbody>${day.rows.map(([name,score],i)=>
          `<tr class="${name===day.guest?'guest':''}" style="--row:${i}"><td>${i+1}</td><th scope="row">${name}</th><td>${score}</td></tr>`
        ).join('')}</tbody></table>`
      ).join('')+'</div>'+pen('Thanks for stopping by.')
    case 'leaders':
      return table(Object.entries(players).sort((a,b)=>b[1].average-a[1].average)
        .map(([name,p])=>[name,p.average,p.games,p.wins,p.perfect,p.cards.at(-1).total]),[],['Player','Avg','Games','Wins','100s','Best']) + celebration()
    case 'ticket':
      return `<img src="cards/${player.art}.svg" alt=""><div>${table([['Games',player.games],['Wins',player.wins],['Perfect taps',player.perfect],['Average score',player.average],['Best',player.cards.at(-1).total],['Best continent',player.continent]])}</div>`
  }
}
function render(stop){
  const city = places[stop.city][0]
  const src = 'cards/'+stop.city+'.svg'
  const sharedCard = shared.includes(stop) || stop.type==='leaders'
  const stamp = sharedCard ? 'group' : picker.value.toLowerCase()
  card.innerHTML = `<div class="postage"><div class="meta"><span>MapTapWrap / 2026</span></div>
    <img class="stamp" src="cards/stamp-${stamp}.svg" alt="${sharedCard ? 'Group' : picker.value}">
    <div class="mark">${stop.date}<br>2026</div>
    <h2 class="${stop.title.length>22?'long':''}">${stop.title}</h2></div>
    <div class="content ${stop.type}">${content(stop)}${['sheet','streak','comeback'].includes(stop.type)?celebration():''}</div>
    <footer><span>${stop.type==='ticket'?'Thanks for flying with us':city}</span>✈ &nbsp; Par avion</footer>`
  $('#front source').srcset = 'cards/'+stop.city+'-portrait.svg'
  $('#front img').src = src
  $('#front img').alt = 'Greetings from '+city
}
function selectPlayer(){
  const player = players[picker.value]
  stops = []
  if(player){
    const [opening,country,third,fourth,fifth,best] = player.cards
    stops = [opening,shared[0],country,third,shared[1],fourth,fifth,shared[2],best]
    stops.push({type:'leaders',city:'rovaniemi',date:'23 DEC',title:'Final boarding call'},
      {type:'ticket',city:player.art,date:'23 DEC',title:picker.value+'’s MapTapWrap'})
  }
  show(0)
}
function flip(revealed){
  article.classList.toggle('flipped',revealed)
  card.setAttribute('aria-hidden',!revealed)
  front.setAttribute('aria-hidden',revealed)
  next.textContent = !page ? (stops.length?'Tap to start →':'Select your name') :
    page===stops.length?'Fly again ↻':!revealed?'Tap to flip ↻':'Tap for next →'
}
let exitTimer
function show(n,depart=false){
  if(exitTimer) clearTimeout(exitTimer)
  article.classList.remove('leaving')
  page = n
  const stop = stops[n-1]
  const end = !!stop && n>9
  const landing = depart && phone.matches && !!stop && !end && !motion.matches
  article.classList.toggle('airborne',landing)
  article.classList.remove('landed')
  back.disabled = !page
  $('#cover').hidden = !!page
  $('#mail').hidden = !page
  front.hidden = !page || end
  $('#count').textContent = !page ? (stops.length?'9 stops':'2026') : end ? (n===10?'Standings':'Recap') : 'Stop '+n+' / 9'
  $('#cover label').textContent = stops.length ? picker.value+' · '+players[picker.value].games+' games':''
  article.classList.add('reset')
  article.classList.remove('turn')
  article.classList.toggle('post',!!page)
  article.classList.toggle('end',end)
  if(stop) render(stop)
  flip(end)
  if(landing) next.textContent = 'In flight…'
  void article.offsetWidth
  article.classList.remove('reset')
  article.classList.add('turn')
  if(stop || turns || latitude!==20 || frame) fly(landing)
}
function forward(){
  if(article.classList.contains('airborne') || article.classList.contains('leaving')) return
  if(!stops.length){
    picker.focus()
    if(picker.showPicker) picker.showPicker()
    return
  }
  if(page && !article.classList.contains('flipped')) flip(true)
  else if(page && phone.matches && !motion.matches){
    article.classList.add('leaving')
    exitTimer = setTimeout(()=>show((page+1)%(stops.length+1),true),360)
  } else show((page+1)%(stops.length+1),true)
}
article.onclick = next.onclick = forward
back.onclick = () => {
  if(page) show(page-1)
}
document.addEventListener('keydown',event=>{
  if(event.target===picker) return
  if(event.key==='ArrowRight') next.click()
  if(event.key==='ArrowLeft') back.click()
})
for(const name of Object.keys(players)) picker.add(new Option(name,name))
picker.onchange = selectPlayer
function openRoute(){
  const [passenger,preview] = location.hash.slice(1).split('/')
  picker.value = passenger === 'Liv' ? 'Olivia' : Object.hasOwn(players,passenger) ? passenger : ''
  selectPlayer()
  if(stops.length && /^[1-9]$/.test(preview)) show(Number(preview))
}
window.addEventListener('hashchange',openRoute)
openRoute()
