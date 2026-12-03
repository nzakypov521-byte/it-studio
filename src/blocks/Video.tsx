function Video() {
  return (
    <section className="relative pt-16 text-center md:pt-17.5">
      <div className="absolute inset-x-0 top-0 h-[85%] max-h-142.5 md:h-142.5 bg-[#343031] bg-[url('/images/team.png')] bg-cover bg-center before:absolute before:inset-0 before:bg-white/15" />
      <div className="container-page relative">
        <h2 className="section-title leading-[1.2] text-white md:leading-[1.2]">Видео о нашей работе</h2>
        <p className="mt-4 leading-[1.3] text-white md:mt-5.5">Просто посмотрите, как мы работаем</p>
        <div className="relative mx-auto mt-12 grid aspect-97/43 min-h-48 max-w-242.5 place-items-center overflow-hidden rounded-card bg-[#343031] md:mt-17.5">
          <img src="images/video.png" alt="" width="970" height="430" className="absolute inset-0 size-full object-cover brightness-80" />
          <button type="button" className="relative flex items-center gap-4 rounded-full border border-white px-6 py-3 font-medium text-white sm:h-25 sm:w-75 sm:gap-5.25 sm:py-5 sm:pr-7 sm:pl-10 sm:whitespace-nowrap">
            <img src="images/play.svg" alt="" width="60" height="60" className="shrink-0 max-sm:size-10" />
            Смотреть видео
          </button>
        </div>
        <div className="mt-14 border-b border-[#e0e0e0] md:mt-21.25" />
      </div>
    </section>
  )
}

export default Video
