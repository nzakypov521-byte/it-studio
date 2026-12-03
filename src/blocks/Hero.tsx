import Navigation from "../components/Navigation"

function Hero() {
  return (
    <header className="relative isolate flex min-h-160 flex-col overflow-hidden bg-[#343031] text-white md:min-h-225">
      <img src="images/team.png" alt="" className="absolute inset-0 -z-20 size-full object-cover object-[center_21.4%]" />
      <div className="absolute inset-0 -z-10 bg-black/20" />
      <div className="relative flex flex-1 flex-col">
        <Navigation />
        <div className="container-page flex flex-1 flex-col items-center justify-center pt-10 pb-20 text-center md:justify-start md:pt-54.75">
          <p className="font-medium">Передовая IT студия</p>
          <h1 className="mt-5 max-w-207.25 text-hero-mobile leading-[1.1] font-extrabold md:text-5xl">
            Мы создаем легкие решения<br className="hidden md:block" /> сложных задач и проблем
          </h1>
          <button type="button" className="button-blue mt-10 md:mt-13.75">Наши проекты</button>
        </div>
      </div>
    </header>
  )
}

export default Hero
