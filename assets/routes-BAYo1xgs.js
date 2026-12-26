import{n as e,r as t}from"./index-iSp1nA-d.js";import{i as n,n as r,t as i}from"./site-header-Ct8_qCKM.js";var a=t();function o(){return(0,a.jsxs)(`div`,{className:`stage flex min-h-screen flex-col`,children:[(0,a.jsx)(`style`,{children:s}),(0,a.jsx)(r,{}),(0,a.jsx)(`main`,{className:`mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 lg:py-12`,children:(0,a.jsxs)(`div`,{className:`grid items-start gap-8 lg:grid-cols-12 lg:gap-10`,children:[(0,a.jsxs)(`div`,{className:`flex min-h-72 flex-col lg:sticky lg:top-24 lg:col-span-5 lg:h-[calc(100dvh-7.5rem)] lg:min-h-0`,children:[(0,a.jsx)(`h1`,{className:`max-w-md text-4xl text-ink sm:text-5xl`,children:`What you can take safely.`}),(0,a.jsxs)(`div`,{className:`mt-7 flex flex-wrap gap-3`,children:[(0,a.jsx)(e,{to:`/guide`,search:{},className:`btn inline-flex min-h-11 items-center rounded-lg bg-clinic px-5 text-canvas`,children:`Start an assessment`}),(0,a.jsx)(e,{to:`/method`,className:`btn inline-flex min-h-11 items-center rounded-lg border border-line bg-paper px-5 text-ink hover:bg-soft`,children:`Read the method`})]}),(0,a.jsxs)(`div`,{className:`home-field mt-6 min-h-48 flex-1`,"aria-hidden":`true`,children:[(0,a.jsx)(`span`,{className:`home-wash`}),(0,a.jsx)(`span`,{className:`home-shaft`}),(0,a.jsx)(`span`,{className:`home-orb home-orb-a`}),(0,a.jsx)(`span`,{className:`home-orb home-orb-b`}),(0,a.jsx)(`span`,{className:`home-horizon`}),(0,a.jsx)(`span`,{className:`home-grain`})]})]}),(0,a.jsxs)(`section`,{className:`card rounded-2xl border border-line bg-paper/90 p-3 backdrop-blur-sm sm:p-4 lg:col-span-7`,children:[(0,a.jsx)(`h2`,{className:`px-2 py-2 text-sm text-muted`,children:`Select one or more`}),(0,a.jsx)(`ul`,{className:`grid gap-2 sm:grid-cols-2`,children:n.map(t=>(0,a.jsx)(`li`,{children:(0,a.jsx)(e,{to:`/guide`,search:{symptom:t.id},className:`btn flex min-h-14 items-center rounded-xl border border-transparent bg-soft px-4 text-ink hover:border-line hover:bg-clinic-soft`,children:t.name})},t.id))})]})]})}),(0,a.jsx)(i,{})]})}var s=`
.home-field{position:relative;overflow:hidden;border-radius:1.25rem;border:1px solid var(--color-line);background:
  radial-gradient(90% 70% at 50% 115%, color-mix(in srgb, var(--color-ink) 16%, transparent), transparent 62%),
  var(--color-soft);
box-shadow:var(--shadow-card), inset 0 0 80px color-mix(in srgb, var(--color-ink) 8%, transparent)}
.home-field span{position:absolute;display:block}
.home-wash{inset:-30%;background:
  radial-gradient(36% 32% at 22% 18%, color-mix(in srgb, var(--color-accent) 70%, transparent), transparent 68%),
  radial-gradient(28% 34% at 78% 72%, color-mix(in srgb, var(--color-accent) 28%, transparent), transparent 70%);
animation:home-wash 18s ease-in-out infinite alternate}
.home-shaft{inset:-15% -40%;background:linear-gradient(112deg, transparent 34%, color-mix(in srgb, var(--color-paper) 55%, transparent) 46%, color-mix(in srgb, var(--color-accent) 62%, transparent) 50%, transparent 60%);opacity:.8;animation:home-shaft 14s ease-in-out infinite}
.home-orb{border-radius:999px}
.home-orb-a{width:52%;height:42%;left:4%;top:8%;background:radial-gradient(circle, color-mix(in srgb, var(--color-accent) 55%, transparent), transparent 66%);animation:home-float 16s ease-in-out infinite}
.home-orb-b{width:40%;height:34%;right:0;bottom:6%;background:radial-gradient(circle, color-mix(in srgb, var(--color-ink) 22%, transparent), transparent 68%);animation:home-float 20s ease-in-out infinite reverse}
.home-horizon{left:10%;right:10%;top:64%;height:1px;background:linear-gradient(90deg, transparent, color-mix(in srgb, var(--color-accent) 80%, white), transparent);box-shadow:0 0 28px 2px color-mix(in srgb, var(--color-accent) 45%, transparent)}
.home-grain{inset:0;opacity:.22;background-image:radial-gradient(var(--color-ink) .7px, transparent .7px);background-size:3px 3px;animation:home-grain 12s linear infinite}
@keyframes home-wash{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(4%,-5%,0) scale(1.08)}}
@keyframes home-shaft{0%,100%{transform:translate3d(-12%,0,0)}50%{transform:translate3d(14%,0,0)}}
@keyframes home-float{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(16px,-18px,0)}}
@keyframes home-grain{from{transform:translate3d(0,0,0)}to{transform:translate3d(-3px,-3px,0)}}
@media (prefers-reduced-motion:reduce){
  .home-wash,.home-shaft,.home-orb,.home-grain{animation:none}
}
`;export{o as component};