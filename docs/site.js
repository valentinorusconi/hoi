// Hoi website: the try-it question and gentle entrances. Without JavaScript the page is complete:
// the question shows its answer in a <details>, and every section is visible.
document.documentElement.classList.add('js')

const quiz = document.querySelector('.quiz')
if (quiz) {
  const buttons = [...quiz.querySelectorAll('.opts button')]
  const panels = { good: quiz.querySelector('.feedback.good'), bad: quiz.querySelector('.feedback.bad') }
  buttons.forEach(button => button.addEventListener('click', () => {
    const right = button.dataset.right === 'true'
    buttons.forEach(b => {
      b.disabled = true
      if (b.dataset.right === 'true') b.classList.add('right')
    })
    if (!right) button.classList.add('wrong')
    const panel = right ? panels.good : panels.bad
    panel.hidden = false
    panel.querySelector('strong').focus()
  }))
  quiz.querySelectorAll('.again').forEach(again => again.addEventListener('click', () => {
    buttons.forEach(b => { b.disabled = false; b.classList.remove('right', 'wrong') })
    panels.good.hidden = panels.bad.hidden = true
    buttons[0].focus()
  }))
}

const rising = document.querySelectorAll('.rise')
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return
    entry.target.classList.add('in')
    io.unobserve(entry.target)
  }), { rootMargin: '0px 0px -8% 0px' })
  rising.forEach(el => io.observe(el))
} else {
  rising.forEach(el => el.classList.add('in'))
}
