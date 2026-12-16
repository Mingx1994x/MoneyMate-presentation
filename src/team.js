// 頭像從 GitHub 抓下來放在專案裡，離線也能用；檔名是 GitHub 帳號
const files = import.meta.glob('./avatars/*.{png,jpg}', { eager: true, import: 'default' })
const fileOf = (github) => Object.entries(files).find(([path]) => path.startsWith(`./avatars/${github}.`))?.[1]

/** 圓形頭像，className 放尺寸 */
export const avatar = (github, className) =>
  `<img src="${fileOf(github)}" alt="" class="shrink-0 rounded-full border-[3px] border-coin-deep bg-paper object-cover ${className}">`

/**
 * 組員卡片，翻到這頁就依序入場，不佔「下一步」：前一張跑到一半，下一張接著出來（style.css 的 .stagger）。
 * 2xl 是 1920 寬的投影畫面，字要放大
 */
export const team = (members) => `
<ul class="stagger grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
  ${members.map(({ name, github, role, work }, i) => `
  <li style="--i: ${i}" class="card flex flex-col items-center px-3 py-6 text-center 2xl:px-4 2xl:py-9">
    ${avatar(github, 'h-22 w-22 2xl:h-32 2xl:w-32')}
    <span class="mt-4 text-2xl leading-tight font-black lg:text-3xl 2xl:text-[40px]">${name}</span>
    <span class="badge badge-green mt-2 text-base 2xl:mt-3 2xl:text-xl">${role}</span>
    <ul class="mt-5 w-full space-y-1.5 border-t-[3px] border-dash pt-4 text-base font-bold lg:text-lg 2xl:mt-7 2xl:space-y-3 2xl:pt-6 2xl:text-[26px]">
      ${work.map((item) => `<li>${item}</li>`).join('')}
    </ul>
  </li>`).join('')}
</ul>`
