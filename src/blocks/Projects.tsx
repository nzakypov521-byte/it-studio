function Projects() {
  return (
    <section className="bg-section py-16 text-center md:pt-25 md:pb-32.5">
      <div className="container-page">
        <h2 className="section-title leading-[1.2] text-black md:leading-[1.2]">Наши проекты</h2>
        <p className="mx-auto mt-8 max-w-182.5 md:mt-10.5 leading-[1.6] text-muted">Lorem Ipsum — это текст-«рыба», часто используемый в печати и веб-дизайне. Lorem Ipsum является стандартной «рыбой» для текстов на латинице с начала XVI века.</p>
        <div className="mt-12 grid grid-cols-2 gap-4 md:mt-17.5 md:grid-cols-4 md:gap-7.5">
          <img src="images/code.png" alt="" width="255" height="255" className="aspect-square w-full rounded-card object-cover" />
          <img src="images/code.png" alt="" width="255" height="255" className="aspect-square w-full rounded-card object-cover" />
          <img src="images/code.png" alt="" width="255" height="255" className="aspect-square w-full rounded-card object-cover" />
          <img src="images/code.png" alt="" width="255" height="255" className="aspect-square w-full rounded-card object-cover" />
        </div>
        <button type="button" className="button-blue mt-12.5">Все проекты</button>
      </div>
    </section>
  )
}

export default Projects
