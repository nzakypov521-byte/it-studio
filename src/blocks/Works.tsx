function Works() {
  return (
    <section className="relative pt-16 pb-14 md:pt-25 md:pb-21.25">
      <div className="absolute inset-x-0 top-0 h-90 bg-linear-to-r from-[#504dc2] from-[20.443%] to-[#5f12d0] to-[80.911%] md:h-122.5" />
      <div className="container-page relative">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <h2 className="section-title max-w-135 text-white">Наши работы, на которых мы специализируемся</h2>
          <button type="button" className="button-blue md:mt-5">Все услуги</button>
        </div>
        <div className="mt-12 grid gap-8 border-b border-[#e0e0e0] pb-14 md:mt-13 md:grid-cols-3 md:pb-21.25">
          <article>
            <img src="images/team.png" alt="" width="350" height="300" className="aspect-7/6 w-full rounded-card object-cover" />
            <h3 className="mt-7.5 text-lg leading-none font-semibold text-black"><span className="text-accent">01.</span> Исследование и упаковка</h3>
            <p className="mt-7.25 leading-[1.6] text-muted md:min-h-29.25">Lorem Ipsum - это текст-«рыба», часто используемый в печати и веб-дизайне. Lorem Ipsum является стандартной «рыбой» для текстов на латинице с начала XVI века.</p>
            <span className="mt-7.5 inline-block leading-5 font-medium text-accent underline">Подробнее</span>
          </article>
          <article>
            <img src="images/team.png" alt="" width="350" height="300" className="aspect-7/6 w-full rounded-card object-cover" />
            <h3 className="mt-7.5 text-lg leading-none font-semibold text-black"><span className="text-accent">01.</span> Исследование и упаковка</h3>
            <p className="mt-7.25 leading-[1.6] text-muted md:min-h-29.25">Lorem Ipsum - это текст-«рыба», часто используемый в печати и веб-дизайне. Lorem Ipsum является стандартной «рыбой» для текстов на латинице с начала XVI века.</p>
            <span className="mt-7.5 inline-block leading-5 font-medium text-accent underline">Подробнее</span>
          </article>
          <article>
            <img src="images/team.png" alt="" width="350" height="300" className="aspect-7/6 w-full rounded-card object-cover" />
            <h3 className="mt-7.5 text-lg leading-none font-semibold text-black"><span className="text-accent">01.</span> Исследование и упаковка</h3>
            <p className="mt-7.25 leading-[1.6] text-muted md:min-h-29.25">Lorem Ipsum - это текст-«рыба», часто используемый в печати и веб-дизайне. Lorem Ipsum является стандартной «рыбой» для текстов на латинице с начала XVI века.</p>
            <span className="mt-7.5 inline-block leading-5 font-medium text-accent underline">Подробнее</span>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Works
