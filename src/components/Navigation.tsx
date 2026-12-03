function Navigation() {
  return (
    <nav aria-label="Главное меню" className="border-b border-white/35">
      <ul className="container-page flex min-h-24.75 flex-wrap justify-center gap-x-5 text-sm font-medium text-white sm:justify-end sm:gap-x-10 sm:text-base">
        <li className="flex items-center relative after:absolute after:-inset-x-5 after:bottom-0 after:h-0.5 after:bg-white">Главная</li>
        <li className="flex items-center">Наши проекты</li>
        <li className="flex items-center">Услуги</li>
        <li className="flex items-center">Новости</li>
        <li className="flex items-center">Контакты</li>
      </ul>
    </nav>
  )
}

export default Navigation
