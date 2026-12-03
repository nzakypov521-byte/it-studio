function Subscribe() {
  return (
    <section className="container-page py-16 text-center md:py-21.25">
      <h2 className="text-lg font-semibold text-black">Подпишитесь на нашу рассылку</h2>
      <p className="mt-4 text-muted">Полезные статьи, акции, новости — получите все это сейчас!</p>
      <div className="mx-auto mt-7 flex max-w-122.25 overflow-hidden rounded-full border border-[#f2f2f2] shadow-panel">
        <input type="email" aria-label="Ваш e-mail" placeholder="Ваш e-mail" className="min-w-0 flex-1 px-4 text-caption -outline-offset-3 sm:px-8" />
        <button type="button" className="min-h-11.25 bg-accent px-4 font-medium text-white sm:w-47.5">Подписаться</button>
      </div>
      <p className="mt-8.75 text-caption text-muted">Мы не шлем спам, и не передаем никому ваши данные.</p>
    </section>
  )
}

export default Subscribe
