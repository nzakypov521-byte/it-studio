function About() {
  return (
    <section className="bg-section py-16 md:pt-25 md:pb-17.5">
      <div className="container-page">
        <div className="grid items-center gap-10 border-b border-[#e0e0e0] pb-12 md:grid-cols-2 md:gap-16 md:pb-22.5">
          <div>
            <h2 className="section-title max-w-107.5">Высокие стандарты разработки</h2>
            <p className="mt-10 max-w-122.25 leading-[1.6] text-muted">Lorem Ipsum — это текст-«рыба», часто используемый в печати и веб-дизайне. Lorem Ipsum является стандартной «рыбой» для текстов на латинице с начала XVI века. стандартной "рыбой" для текстов на латинице с начала XVI века.</p>
            <span className="mt-7 inline-block font-medium text-accent underline">Подробнее о компании</span>
          </div>
          <img src="images/office.png" alt="Работа над проектом" width="500" height="400" className="aspect-5/4 w-full max-w-125 justify-self-end rounded-photo object-cover shadow-panel" />
        </div>
        <div className="mx-auto mt-12 flex max-w-230 flex-wrap justify-center gap-7 md:mt-17.25 md:justify-between">
          <div>
            <div className="flex items-center gap-5">
              <img src="images/programming.svg" alt="" width="30" height="30" />
              <span className="text-4xl leading-none text-black">125</span>
            </div>
            <p className="mt-3.75 leading-4 text-muted" lang="en">Our projects</p>
          </div>
          <div>
            <div className="flex items-center gap-5">
              <img src="images/programming.svg" alt="" width="30" height="30" />
              <span className="text-4xl leading-none text-black">125</span>
            </div>
            <p className="mt-3.75 leading-4 text-muted" lang="en">Our projects</p>
          </div>
          <div>
            <div className="flex items-center gap-5">
              <img src="images/programming.svg" alt="" width="30" height="30" />
              <span className="text-4xl leading-none text-black">125</span>
            </div>
            <p className="mt-3.75 leading-4 text-muted" lang="en">Our projects</p>
          </div>
          <div>
            <div className="flex items-center gap-5">
              <img src="images/programming.svg" alt="" width="30" height="30" />
              <span className="text-4xl leading-none text-black">125</span>
            </div>
            <p className="mt-3.75 leading-4 text-muted" lang="en">Our projects</p>
          </div>
          <div>
            <div className="flex items-center gap-5">
              <img src="images/programming.svg" alt="" width="30" height="30" />
              <span className="text-4xl leading-none text-black">125</span>
            </div>
            <p className="mt-3.75 leading-4 text-muted" lang="en">Our projects</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
