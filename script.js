// CONSTANTS 
const FOCUS_TIME = 60 * 25   // 1500 seconds
const BREAK_TIME = 60 * 5  // 300 seconds
const TOTAL_SESSIONS = 4

// STATE 
let timeLeft = FOCUS_TIME
let isRunning = false
let isFocusMode = true
let currentSession = 1
let timerInterval = null

// GRAB ELEMENTS 
const timerDisplay = document.getElementById('timer-display')
const startBtn = document.getElementById('start-btn')
const modeLabel = document.getElementById('mode-label')
const sessionCounter = document.getElementById('session-counter')
const quoteBox = document.getElementById('quote-box')
const quoteText = document.getElementById('quote-text')
const quoteAuthor = document.getElementById('quote-author')
const container = document.querySelector('.container')

// FORMAT TIME 
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

// ── QUOTE POOL ──
let quotePool = []

async function fetchQuote() {
  if (quotePool.length === 0) {
    try {
      const response = await fetch('https://corsproxy.io/?' + encodeURIComponent('https://zenquotes.io/api/quotes'))
      const data = await response.json()
      quotePool = data.sort(() => Math.random() - 0.5)
    } catch (error) {
      quoteText.textContent = '"Take a deep breath."'
      quoteAuthor.textContent = '— You'
      return
    }
  }
  const quote = quotePool.pop()
  quoteText.textContent = `"${quote.q}"`
  quoteAuthor.textContent = `— ${quote.a}`
}

// SWITCH MODE 
function switchMode() {
  if (isFocusMode) {
    // switching to break
    isFocusMode = false
    timeLeft = BREAK_TIME
    modeLabel.textContent = 'Break Time'
    container.classList.add('break-mode')
    quoteBox.classList.remove('hidden')
    fetchQuote()
  } else {
    container.classList.remove('break-mode')
    quoteBox.classList.add('hidden')

    if (currentSession < TOTAL_SESSIONS) {
      // switching to next focus session
      isFocusMode = true
      currentSession++
      timeLeft = FOCUS_TIME
      modeLabel.textContent = 'Focus Time'
      sessionCounter.textContent = `Session ${currentSession} of ${TOTAL_SESSIONS}`
    } else {
      // all sessions done — stop the timer, stay in break mode
      clearInterval(timerInterval)
      isRunning = false
      container.classList.add('break-mode')
      timerDisplay.textContent = '00:00'
      modeLabel.textContent = 'Break Time'
      sessionCounter.textContent = 'All sessions complete!'
      startBtn.textContent = 'Restart'
    }
  }
}

// TICK 
function tick() {
  if (timeLeft > 0) {
    timeLeft--
    timerDisplay.textContent = formatTime(timeLeft)
  } else {
    switchMode()
  }
}

// RESET
function resetTimer() {
  clearInterval(timerInterval)
  isRunning = false
  isFocusMode = true
  currentSession = 1
  timeLeft = FOCUS_TIME
  timerDisplay.textContent = formatTime(timeLeft)
  modeLabel.textContent = 'Focus Time'
  sessionCounter.textContent = `Session 1 of ${TOTAL_SESSIONS}`
  startBtn.textContent = 'Start'
  container.classList.remove('break-mode')
  quoteBox.classList.add('hidden')
}

// START / PAUSE
function toggleTimer() {
  if (startBtn.textContent === 'Restart') { resetTimer(); return }
  if (isRunning) {
    clearInterval(timerInterval)
    isRunning = false
    startBtn.textContent = 'Resume'
  } else {
    timerInterval = setInterval(tick, 1000)
    isRunning = true
    startBtn.textContent = 'Pause'
  }
}

// EVENT LISTENER 
startBtn.addEventListener('click', toggleTimer)

// INIT 
timerDisplay.textContent = formatTime(timeLeft)
sessionCounter.textContent = `Session ${currentSession} of ${TOTAL_SESSIONS}`