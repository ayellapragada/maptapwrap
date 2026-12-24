// Rasterize Natural Earth once, then look up the visible hemisphere by latitude and longitude.
function createGlobe(canvas, polygons) {
  const texture = document.createElement('canvas')
  texture.width = 1440
  texture.height = 720
  const map = texture.getContext('2d')
  map.fillStyle = '#62cec2'
  map.fillRect(0,0,1440,720)
  map.fillStyle = '#086560'
  for (const polygon of polygons) {
    map.beginPath()
    for (const ring of polygon) {
      for (const [lon,lat] of ring) map.lineTo(720+lon*4,360-lat*4)
      map.closePath()
    }
    map.fill('evenodd')
  }
  map.fillStyle = '#fff2cc70'
  for (let x=0;x<1440;x+=80) map.fillRect(x,0,2,720)
  for (let y=0;y<720;y+=60) map.fillRect(0,y,1440,2)
  const pixels = new Uint32Array(map.getImageData(0,0,1440,720).data.buffer)
  const ctx = canvas.getContext('2d')
  const rad = Math.PI/180
  return (lat,lon,moving) => {
    const size = moving ? 240 : 540
    if(canvas.width !== size) canvas.width = canvas.height = size
    const frame = ctx.createImageData(size,size)
    const out = new Uint32Array(frame.data.buffer)
    const a = Math.sin(lat*rad), b = Math.cos(lat*rad)
    for(let j=0;j<size;j++){
      const y = 1-(2*j+1)/size
      for(let i=0;i<size;i++){
        const x = (2*i+1)/size-1
        const depth = 1-x*x-y*y
        if(depth<0) continue
        const z = Math.sqrt(depth)
        const row = Math.min(719,Math.floor(360-4*Math.asin(y*b+z*a)/rad))
        const col = Math.floor((720+lon*4+4*Math.atan2(x,z*b-y*a)/rad+2880)%1440)
        out[j*size+i] = pixels[row*1440+col]
      }
    }
    ctx.putImageData(frame,0,0)
  }
}
