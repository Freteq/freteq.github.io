const scrollInfo = document.getElementById("scroll-bottom");
import { createTimeline, stagger, utils, splitText } from 'https://esm.sh/animejs';

setTimeout(() => {
    scrollInfo.animate([
        { opacity: 0, transform: 'translateY(16px)' },
        { opacity: 1, transform: 'translateY(0)' }
    ],
    {
        duration: 1000,
        iterations: 1,
        fill: 'forwards'
    })
}, 3000);

const { words, chars } = splitText('#mht-h1', {
  words: { wrap: 'clip' },
  chars: true,
});

createTimeline({
  loop: false,
  defaults: { ease: 'inOut(3)', duration: 650 }
})
.add(words, {
  y: [$el => +$el.dataset.line % 2 ? '100%' : '-100%', '0%'],
}, stagger(125)).init();