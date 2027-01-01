// The home screen: pick a year to hear that part of the journey.
// image: swap in another file from assets/ to change the outfit for that year.
const jacket = 'assets/avatar-jacket.webp';
const steps = [
  { year: '2021', image: jacket, say: 'Day one!', text: 'In 2021 I started as a labourer on construction sites.' },
  { year: '2022', image: jacket, say: 'Moving up!', text: 'In 2022 I became a skilled worker on HS2.' },
  { year: '2023', image: jacket, say: 'Next, please!', text: 'In 2023 I moved to a Nisa Local shop in Bristol, serving customers and managing the shop.' },
  { year: '2024', image: jacket, say: 'Back on site!', text: 'In 2024 I went back to construction with Hays, and started studying Azure alongside.' },
  { year: '2025', image: jacket, say: 'Passed first time!', text: 'In September 2025 I passed the Azure Administrator exam, AZ-104, on my first attempt.' },
  { year: 'Now', image: jacket, say: 'Welcome!', text: 'Hello, I’m Nikhil Paul. I work in construction and I’m building my way into cloud and IT support.' },
];

const avatar = document.getElementById('c');
const bubble = document.getElementById('say');
const text = document.getElementById('tx');
const years = document.getElementById('y');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let current = steps.length - 1;
let timer;

function show(i) {
  const step = steps[i];
  current = i;
  avatar.src = step.image;
  bubble.textContent = step.say;
  [...years.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  clearInterval(timer);
  if (calm.matches) { text.textContent = step.text; return; }
  let n = 0;
  timer = setInterval(() => {
    n += 2;
    text.textContent = step.text.slice(0, n);
    if (n >= step.text.length) clearInterval(timer);
  }, 25);
}

steps.forEach((step, i) => {
  const button = document.createElement('button');
  button.textContent = step.year;
  button.setAttribute('aria-pressed', i === current);
  button.addEventListener('click', () => show(i));
  years.append(button);
});
document.getElementById('me').addEventListener('click', () => show((current + 1) % steps.length));
