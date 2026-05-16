const visualizer =
document.getElementById('visualizer');

for(let i=0;i<128;i++){

  const bar = document.createElement('div');

  bar.classList.add('bar');

  visualizer.appendChild(bar);

}

const bars =
document.querySelectorAll('.bar');

setInterval(()=>{

  bars.forEach(bar=>{

    bar.style.height =
      Math.random()*120 + 'px';

  });

},100);