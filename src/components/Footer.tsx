function Footer() {
  return (
    <footer className="bg-section pt-14 md:pt-17.5">
      <div className="container-page">
        <div className="grid gap-8 border-b border-[#e0e0e0] pb-12 sm:grid-cols-2 md:grid-cols-4 md:gap-7.5 md:pb-17.5">
          <div>
            <h2 className="text-lg font-semibold text-black">Контактная информация</h2>
            <ul className="mt-7 grid gap-5 text-sm leading-5 text-muted md:gap-6">
              <li className="flex items-center gap-3">
                <span className="grid w-3.75 shrink-0 place-items-center"><img src="images/envelope.svg" alt="" /></span>
                test@test.ru
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-3.75 shrink-0 place-items-center"><img src="images/phone.svg" alt="" /></span>
                +8 777 555 66 99
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-3.75 shrink-0 place-items-center"><img src="images/pin.svg" alt="" /></span>
                Москва, Бульвар Ленина 33
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-black">Основные ссылки</h2>
            <ul className="mt-7 grid gap-5 text-sm leading-5 text-muted md:gap-6">
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                Главная
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                Наши проекты
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                Наши услуги
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                Контакты
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-black">Наши проекты</h2>
            <ul className="mt-7 grid gap-5 text-sm leading-5 text-muted md:gap-6">
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                РосНано
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                Сколково
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                Проект «Восток»
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                ТЭЦ Калининграда
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-black">Социальные сети</h2>
            <ul className="mt-7 grid gap-5 text-sm leading-5 text-muted md:gap-6">
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                VK.com
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                Instagram
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                Facebook
              </li>
              <li className="flex items-center gap-3">
                <span className="grid w-2.5 shrink-0 place-items-center"><img src="images/arrow.svg" alt="" /></span>
                Twitter
              </li>
            </ul>
          </div>
        </div>
        <p className="py-7 text-center text-caption text-muted">© 2019. Все права защищены.</p>
      </div>
    </footer>
  )
}

export default Footer
