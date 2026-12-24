// Hand-edited for the October 16 – December 23, 2026 score snapshot.
const places = {
  cuba:['Havana, Cuba',23.11,-82.37], uk:['Dundee, United Kingdom',56.46,-2.97],
  italy:['Pisa, Italy',43.72,10.4], canada:['Canada',43.08,-79.07],
  alaska:['Utqiaġvik, Alaska',71.29,-156.79], naples:['Naples, Italy',40.85,14.27],
  wonsan:['Wonsan',39.15,127.44],
  cajamarca: ['Cajamarca',-7.16,-78.51], home: ['World',20,-32], hoboken: ['Hoboken, NJ',40.744,-74.032],
  orleans: ['New Orleans',29.95,-90.07], swift: ['Swift Current',50.29,-107.8],
  halifax: ['Halifax',44.65,-63.57], shanghai: ['Shanghai',31.23,121.47],
  noumea: ['Nouméa',-22.28,166.46], villa: ['Villa las Estrellas',-62.2,-58.96],
  ordos: ['Ordos',39.61,109.78], mutsamudu: ['Mutsamudu',-12.17,44.4],
  resolute: ['Resolute',74.697,-94.83], tallinn: ['Tallinn',59.44,24.75],
  gander: ['Gander',48.96,-54.61], manila: ['Manila',14.6,120.98],
  grytviken: ['Grytviken',-54.28,-36.51], gibraltar: ['Gibraltar',36.14,-5.35],
  guerrero: ['Guerrero Negro',27.97,-114.06], cove: ['Flying Fish Cove',-10.42,105.68],
  haifa: ['Haifa',32.79,34.99],
  plymouth: ['Plymouth',50.37,-4.14], denver: ['Denver',39.74,-104.99],
  lisbon: ['Lisbon',38.72,-9.14], rovaniemi: ['Rovaniemi',66.5,25.73]
}

const note = (city,date,title,body,ink) => ({city,date,title,body,ink,type:'note'})
const duel = (city,date,title,caption,pairs,ink) => ({city,date,title,caption,pairs,ink,type:'duel'})
const timeline = (city,date,title,caption,points,ink) => ({city,date,title,caption,points,ink,type:'timeline'})
const sheet = (city,date,title,rows,total,ink,marked=[],label='Personal best') =>
  ({city,date,title,rows,total,ink,marked,label,type:'sheet'})

const shared = [
  timeline('hoboken','14 NOV','The one thing we can all agree on',
    '345 rounds. Only once did everyone who played score 100.',
    ['Akshith','Anna','Maria','Ryan','Zac'].map(name=>['',name,100]),''),
  {type:'guests',city:'orleans',date:'05 DEC',title:'Special guest appearances',
    days:[
      {date:'Nov 25',guest:'Jesse',rows:[['Anna', 938], ['Ryan', 919], ['Maria', 918], ['Zac', 897], ['Jesse', 886], ['Olivia', 859], ['Akshith', 824]]},
      {date:'Dec 5',guest:'Jill',rows:[['Anna', 975], ['Zac', 974], ['Ryan', 965], ['Maria', 960], ['Olivia', 924], ['Jill', 912], ['Akshith', 901]]}
    ]},
  duel('halifax','08 NOV','30–30–1','Anna and Zac played 61 games together.',
    [['Anna','30 wins'],['Zac','30 wins']],'The other time, they both got 971.')
]

const country = (city,name,values,cities,title='Your best country') => ({
  type:'country',city,date:'23 DEC',title,name,values,cities,
  average:(values.reduce((sum,x)=>sum+x,0)/values.length).toFixed(2)
})
const streak = (city,date,title,rows,ink='') => ({type:'streak',city,date,title,rows,ink})
const november = ['Hong Kong','Manila','Haifa','Saint Paul','Guerrero Negro']
const scores = (cities,values) => cities.map((name,i)=>[name,values[i]])
const cuba = ['Holguín','Santiago de Cuba','Havana','Camagüey','Havana']
const players = {
  Akshith: {
    average:902.1,continent:'North America',games:57, wins:9, perfect:34, art:'villa',
    cards:[
      note('shanghai','11 DEC','The Akshith Method','Find a densely populated area. Tap.\nIn 14 tries in China, you scored a 98, a 99 and a 100.','Works more often than you’d think.'),
      country('canada','Canada',[98,100,100,80,97,100],
        ['Winnipeg','Halifax','Niagara Falls','Resolute','Swift Current','Halifax']),
      timeline('noumea','22 NOV','Off the globe','You started with 100 and posted the season’s only zero.',
        [['R1','Houston',100],['R2','Asunción',83],['R3','Surat',84],['R4','Niigata',93],['R5','Nouméa',0]],''),
      {type:'ranking',city:'villa',date:'08 DEC',title:'Apparently you know Antarctica',
        rows:[['Akshith',88],['Zac',71],['Anna',58],['Ryan',58],['Olivia',46],['Maria',33]]},
      duel('cajamarca','28 NOV','Photo finish','Ryan led by 12 going into Cajamarca. You scored 84. Ryan scored 80. Round five was worth triple.',
        [['Akshith',904],['Ryan',904]],'Your only tie in 56 games.'),
      sheet('ordos','14 DEC','Home field disadvantage',
        scores(['Pune, India','Gqeberha, South Africa','Montgomery, USA','Paramaribo, Suriname','Ordos, China'],[94,100,95,100,100]),984,'Your only misses?\nIndia and the US.',[0,2])
    ]
  },
  Anna: {
    average:917.4,continent:'Europe',games:68,wins:19,perfect:53,art:'resolute',
    cards:[
      timeline('mutsamudu','11 NOV','Anna, please explain','You beat the other three guesses combined by 57.',
        [['','Akshith',7],['','Maria',17],['','Ryan',18],['','Anna',99]],''),
      country('cuba','Cuba',[95,94,100,99,100],cuba),
      note('resolute','12 NOV','Very pre-1999 of you','You guessed the Northwest Territories. The answer was Resolute, Nunavut.','In 1998 you’d have had the right territory.'),
      timeline('gander','02 DEC','Dead last','You scored 960.',
        [['','Anna',960],['','Ryan',962],['','Olivia',969],['','Maria',969],['','Zac',979]],''),
      duel('tallinn','05 DEC','Haven’t we done this before?','Anna vs. Zac',[['Dec 5','975–974'],['Dec 22','975–974']],'Seventeen days apart.'),
      sheet('manila','27 NOV','Your personal best',scores(november,[95,100,99,100,97]),984,'',[1,3],'/ 1,000')
    ]
  },
  Olivia: {
    average:855.5,continent:'North America',games:30,wins:1,perfect:2,art:'noumea',
    cards:[
      note('grytviken','21 NOV','Islands should be illegal','You got 8 out of 100 in Grytviken.\nAt least you beat Anna.','She got 6.'),
      country('uk','United Kingdom',[98,98,94,91,97,86],
        ['Sheffield','Dundee','Norwich','Plymouth','Reading','Cardiff']),
      timeline('gander','02 DEC','Every four days','Every four days in December, you tied somebody new.',
        [['Dec 02','Maria',969],['Dec 06','Anna',857],['Dec 10','Akshith',943],['Dec 14','Ryan',869],['Dec 18','Zac','?']],'Zac missed his date.'),
      {type:'comeback',city:'noumea',date:'22 NOV',title:'Islands are fine actually',
        caption:'You went into round five in sixth place.',
        rows:[['Maria',652,829],['Zac',641,752],['Ryan',631,820],['Akshith',630,630],['Anna',626,785],['Olivia',624,909]],
        ink:'Then you nailed the last round and won by 80 points.'},
      note('gibraltar','02 DEC','Your areas of expertise','Of the 150 places you guessed, you got two exactly right.','Gibraltar and Atlantic City, New Jersey.'),
      sheet('guerrero','27 NOV','Your personal best',scores(november,[91,99,96,98,98]),970,'',[3,4],'/ 1,000')
    ]
  },
  Maria: {
    average:896.3,continent:'North America',games:68,wins:8,perfect:18,art:'villa',
    cards:[
      {type:'near',city:'wonsan',date:'25 NOV',title:'So close',count:33,
        caption:'You scored 99 almost twice as often as you scored 100.'},
      country('italy','Italy',[99,99,97,98,99,97,91,98,98],
        ['Matterhorn','Bologna','Rome','Taranto','Naples','Pisa','Trento','Siena','Genoa']),
      {type:'ranking',city:'grytviken',date:'21 NOV',title:'With a little help from friends',
        rows:[['Anna',6],['Akshith',8],['Olivia',8],['Ryan',87],['Zac',87],['Maria',100]]},
      timeline('cove','04 DEC','A respectable 48','Your 48 was looking pretty good.',
        [['','Ryan',34],['','Anna',36],['','Olivia',40],['','Maria',48],['','Zac',100]],'Then Zac posted.'),
      country('uk','United Kingdom',[99,98,96,97,99,97,95,96,99,96],
        ['Newcastle','Dundee','Isles of Scilly','Lincoln','Sheffield','Dundee','Norwich','Plymouth','Reading','Cardiff'],
        'Your most consistent country'),
      sheet('haifa','27 NOV','Sorry, everyone',scores(november,[99,100,100,100,96]),987,'Anna and Olivia set personal records. You beat them both.',[1,2,3])
    ]
  },
  Ryan: {
    average:899.7,continent:'Europe',games:68,wins:10,perfect:46,art:'plymouth',
    cards:[
      duel('plymouth','13 DEC','The Mayflower speedrun','December 13 in England. December 17 in Massachusetts.',[['Plymouth',100],['Plymouth Rock',100]],'Nobody else got either one perfect.'),
      country('cuba','Cuba',[99,98,100,98,100],cuba),
      timeline('mutsamudu','11 NOV','Second place','',[['','Anna',99],['','Ryan',18],['','Maria',17],['','Akshith',7]],''),
      streak('naples','19 NOV','Three in a row',[['November 17',978],['November 18',960],['November 19',962]]),
      timeline('denver','23 DEC','Four out of five','Your 46 perfect guesses, by round.',
        [['','Round 1',18],['','Round 2',14],['','Round 3',12],['','Round 4',2],['','Round 5',0]],'You got 99 in round five. Three times.'),
      sheet('lisbon','17 NOV','Your personal best',scores(['Lisbon','Prague','Oakland','Mafraq','Luoyang'],[100,96,100,99,95]),978,'',[0,2],'/ 1,000')
    ]
  },
  Zac: {
    average:925.8,continent:'Europe',games:61,wins:21,perfect:64,art:'resolute',
    cards:[
      {type:'first',city:'rovaniemi',date:'16 OCT',title:'Geography is a bullshit imperialist construct'},
      country('swift','Canada',[100,100,100,100,96,98,100],
        ['Winnipeg','Halifax','Niagara Falls','Resolute','Swift Current','Gander','Halifax'],'The Canada Controversy'),
      duel('cove','04 DEC','Christmas came early','Round five.',[['Zac',100],['Maria',48]],'Maria came second. You won the day by 168.'),
      streak('alaska','28 OCT','Four in a row',[['October 25',933],['October 26',871],['October 27',986],['October 28',939]],
        'The longest winning streak of the season.'),
      note('tallinn','05 DEC','Not again','On December 5 you lost to Anna, 975 to 974. Seventeen days later you got another 974.','Guess what Anna got.'),
      sheet('resolute','12 NOV','Seven points from perfection',scores(['Oslo','Kowloon','Monaco','Niagara Falls','Resolute'],[99,100,97,100,100]),993,'The highest score anyone posted all season.',[0,2],'/ 1,000')
    ]
  }
}
