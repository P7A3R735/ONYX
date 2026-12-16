* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg: #090a0d;
  --silver: #d8dbe2;
  --muted: #9297a3;
  --glass: rgba(255,255,255,.07);
  --border: rgba(255,255,255,.16);
}

body {
  min-height: 100vh;
  background:
    radial-gradient(circle at 85% 5%, #303541 0%, transparent 35%),
    radial-gradient(circle at 5% 75%, #191d26 0%, transparent 40%),
    var(--bg);
  color: #f5f5f7;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif;
  padding: 0 20px 125px;
  overflow-x: hidden;
}

/* Верхняя панель */

.topbar {
  height: 75px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 5px;
  background: linear-gradient(120deg, #fff, #858b98);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.logo span {
  font-size: 8px;
  vertical-align: top;
}

.profile {
  width: 39px;
  height: 39px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--glass);
  color: white;
  backdrop-filter: blur(20px);
}

/* Главный экран */

.hero {
  padding: 55px 0 45px;
}

.eyebrow {
  font-size: 10px;
  letter-spacing: 3px;
  color: #a7abb5;
  margin-bottom: 20px;
}

h1 {
  font-size: clamp(42px, 11vw, 58px);
  line-height: 1.05;
  letter-spacing: -3px;
  font-weight: 800;
}

h1 span {
  color: #9298a5;
}

.hero p:not(.eyebrow) {
  color: var(--muted);
  margin-top: 20px;
  font-size: 14px;
  line-height: 1.6;
}

/* Кнопка поиска */

.discover {
  margin-top: 25px;
  padding: 15px 20px;
  border: 1px solid #ffffff80;
  border-radius: 14px;
  background: linear-gradient(135deg, #f3f4f6, #aeb3bd);
  color: #101116;
  font-weight: 700;
  box-shadow: 0 8px 30px #ffffff12;
  transition: .2s;
}

.discover:active {
  transform: scale(.96);
}

/* Заголовки */

h2 {
  font-size: 20px;
  margin-bottom: 18px;
  font-weight: 700;
}

/* Музыкальные карточки */

.tracks {
  display: grid;
  gap: 12px;
}

.track {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 17px;
  background: var(--glass);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
}

.track img {
  width: 49px;
  height: 49px;
  border-radius: 11px;
  object-fit: cover;
}

.track-info {
  flex: 1;
  min-width: 0;
}

.track-info strong {
  display: block;
  font-size: 13px;
}

.track-info span {
  display: block;
  color: var(--muted);
  font-size: 11px;
  margin-top: 5px;
}

/* Пустая библиотека */

.empty {
  padding: 25px;
  text-align: center;
  color: #999da7;
  background: var(--glass);
  border: 1px solid var(--border);
  border-radius: 18px;
}

/* Нижняя навигация */

.navigation {
  position: fixed;
  z-index: 10;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 30px);
  max-width: 470px;
  display: flex;
  justify-content: space-around;
  padding: 13px 5px;
  border: 1px solid #ffffff25;
  border-radius: 23px;
  background: rgba(30, 31, 38, .72);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  box-shadow: 0 12px 45px #0009;
}

.navigation button {
  background: transparent;
  border: 0;
  color: #d7d9df;
  font-size: 22px;
  display: grid;
  justify-items: center;
  gap: 4px;
}

.navigation small {
  font-size: 9px;
  color: #a6a8b1;
}

/* Поля ввода */

input {
  font-family: inherit;
}

input::placeholder {
  color: #858a96;
}

/* Анимации */

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero {
  animation: fadeIn .7s ease;
}

/* Компьютеры и большие экраны */

@media (min-width: 700px) {
  body {
    max-width: 850px;
    margin: auto;
  }
}
