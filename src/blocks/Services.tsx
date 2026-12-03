function Services() {
  return (
    <section className="container-page py-18 text-center md:pt-27.5 md:pb-26.25">
      <h2 className="section-title mx-auto max-w-185">Мы создаем мобильные приложения для крупных корпораций</h2>
      <p className="mx-auto mt-8 max-w-182.5 leading-[1.6] text-muted md:mt-12">Lorem Ipsum - это текст-«рыба», часто используемый в печати и веб-дизайне. Lorem Ipsum является стандартной «рыбой» для текстов на латинице с начала XVI века.</p>
      <div className="mt-12 grid gap-8 text-left md:mt-17.5 md:grid-cols-3">
        <article className="flex items-start gap-4">
          <div className="grid size-27.5 shrink-0 place-items-center rounded-full border border-[#e0e0e0]">
            <div className="grid size-22.5 place-items-center rounded-full border border-accent">
              <img src="images/project.svg" alt="" width="40" height="40" />
            </div>
          </div>
          <div className="pt-8 md:pt-11.5">
            <h3 className="text-lg font-semibold text-black">Создание сайтов</h3>
            <p className="mt-3 text-sm leading-[1.6] text-muted md:min-h-14.5">Lorem Ipsum - это текст-«рыба», часто используемый в печати и веб-дизайне.</p>
          </div>
        </article>
        <article className="flex items-start gap-4">
          <div className="grid size-27.5 shrink-0 place-items-center rounded-full border border-[#e0e0e0]">
            <div className="grid size-22.5 place-items-center rounded-full border border-accent">
              <img src="images/project.svg" alt="" width="40" height="40" />
            </div>
          </div>
          <div className="pt-8 md:pt-11.5">
            <h3 className="text-lg font-semibold text-black">Создание сайтов</h3>
            <p className="mt-3 text-sm leading-[1.6] text-muted md:min-h-14.5">Lorem Ipsum - это текст-«рыба», часто используемый в печати и веб-дизайне.</p>
          </div>
        </article>
        <article className="flex items-start gap-4">
          <div className="grid size-27.5 shrink-0 place-items-center rounded-full border border-[#e0e0e0]">
            <div className="grid size-22.5 place-items-center rounded-full border border-accent">
              <img src="images/project.svg" alt="" width="40" height="40" />
            </div>
          </div>
          <div className="pt-8 md:pt-11.5">
            <h3 className="text-lg font-semibold text-black">Создание сайтов</h3>
            <p className="mt-3 text-sm leading-[1.6] text-muted md:min-h-14.5">Lorem Ipsum - это текст-«рыба», часто используемый в печати и веб-дизайне.</p>
          </div>
        </article>
      </div>
      <button type="button" className="button-blue mt-12 md:mt-13.75">Все услуги</button>
    </section>
  )
}

export default Services
