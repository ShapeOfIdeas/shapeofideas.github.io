const button = document.querySelector('#copy')
if (button) {
  button.hidden = false
  button.addEventListener('click', async () => {
    const text = document.querySelector('#citation')
    const feedback = document.querySelector('#feedback')
    try {
      await navigator.clipboard.writeText(text.innerText)
      feedback.textContent = 'Copied'
    } catch {
      window.getSelection().selectAllChildren(text)
      feedback.textContent = 'Selected. Use your device’s Copy command.'
    }
  })
}
