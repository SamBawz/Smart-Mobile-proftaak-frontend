<template>
  <div class="container">
    <div class="header-container">
      <div id="header" class="header">
        <div class="left">
          <router-link to="/Chats" class="back-btn">
            <span class="material-icons">arrow_back_ios_new</span>
          </router-link>
        </div>
      </div>
      <div class="chatmessage-title">
        <h1>Sascha</h1>
      </div>
      <div class="profile-picture push">
        <img class="profilePicture" src="../../public/img/sascha.png"/>
      </div>
    </div>


    <div class="message-container">
      <div class="messages-left">
                <span class="message-left">
                    <p>Hey, I saw you used my reference in your article</p>
                </span>
      </div>
      <div class="messages-left">
                <span class="message-left">
                    <p>It was very well written :)</p>
                </span>
      </div>
      <div class="messages-right push">
                <span class="message-right">
                    <p>Thank you! I put alot of work into that article</p>
                </span>
      </div>
      <div class="messages-right push">
                <span class="message-right">
                    <p class="from-me">Your reference was a huge help!</p>
                </span>
      </div>
      <div class="messages-left">
                <span class="message-left">
                    <p>Glad i could help you!</p>
                </span>
      </div>
    </div>
    <div class="chat-message-form-container">
      <!-- <label for="textarea">Write message</label> -->
      <input type="text" class="chat-message-text" placeholder="Type your message here"/>
      <button id="createButton" class="mdc-fab mdc-fab--mini mdc-fab--touch">
        <div class="mdc-fab__ripple"></div>
        <span class="material-icons  mdc-fab__icon">send</span>
        <div class="mdc-fab__touch"></div>
      </button>
    </div>
  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital@1&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");

html {
  background-color: #ffffff !important;
}

@font-face {
  font-family: "Montserrat-Bold";
  src: url("src/assets/fonts/Montserrat-Bold.ttf") format("truetype");
  font-display: swap;
}

@font-face {
  font-family: "Montserrat-Medium";
  src: url("src/assets/fonts/Montserrat-Medium.ttf") format("truetype");
  font-display: swap;
}

@font-face {
  font-family: "Montserrat-Regular";
  src: url("src/assets/fonts/Montserrat-Regular.ttf") format("truetype");
  font-display: swap;
}

:root {
  --colors-background-dark: #2d2d2d;
  --colors-background-light: #ffff;
  --colors-text-light: #4c4c4c;
  --colors-text-highlight: #4c4c4c;
  --colors-text-dark: #000;
  --fonts-head-text: Montserrat-Bold;
  --fonts-normal-text: Montserrat-Medium;
  --colors-subtext: #949494;
  --text-field-color-alt: #B3B3B3;

  --mdc-theme-primary: #803f3c !important;
  /* --mdc-theme-secondary: #029342 !important; */
  --mdc-theme-on-primary: #ffffff !important;
  --mdc-theme-surface: #b73f37 !important;
  --mdc-theme-secondary: #b73f37 !important;
  --mdc-theme-on-surface: #000000 !important;
  --mdc-text-field-icon: #4c4c4c !important;

  --footer-icon-color: B3B3B3;
}

::selection {
  background: var(--mdc-theme-surface);
}

.container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: visible;

  width: 90%;
  margin-right: auto;
  margin-left: auto;
  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
}

.header-container {
  display: flex;
  align-items: center;
  height: 10vh;
}

#header {
  width: auto;
}

.push {
  margin-left: auto;
}

.message{
  display: flex;
  align-items: flex-start;
}

.message > .material-icons{
  font-size: 1rem;
  margin-left: 4px;
}

.message-container > .messages-right {
  display: flex;
  justify-content: right;
}

.message-container > .messages-left {
  display: flex;
  justify-content: left;
}

.chatmessage-title {
  display: flex;
  align-items: center;
  font-family: Montserrat-Bold;
  color: var(--mdc-theme-primary);
  font-size: 1.2em;
  padding: 0;
  margin-left: 40px;
  margin-bottom: 5px;
  height: 9vh;
}

.chatmessage-title h1 {
  padding: 0;
  margin: 0;
}

.message-container .message-right {
  background-color: var(--mdc-theme-primary);
  color: var(--mdc-theme-on-primary);
  border-radius: .5rem;
  padding: 0 .5rem 0 .5rem;
  margin: .2rem 0 .2rem 0;
}

.message-container .message-left {
  background-color: var(--text-field-color-alt);
  color: var(--mdc-theme-on-primary);
  border-radius: .5rem;
  padding: 0 .5rem 0 .5rem;
  margin: .2rem 0 .2rem 0;
}

.message-container .message {
  display: flex;
  align-items: center;
}

.chat-message-form-container {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-top: 45vh;
}

.chat-message-text {
  height: 3vw;
  border-radius: 50px;
  width: 75vw;
  border-style: none;
  box-shadow: 0px 0px 18px 4px #00000014;
  margin-left: .5vw;
  font-family: Montserrat-Regular, sans-serif;
  padding-left: 20px
}

.mdc-fab__icon{
  margin-left: -50px;
  color: gray;
}

/*.status-dot{*/
/*    height: 14px;*/
/*    width: 15px;*/
/*    border: 5px solid #FFFFFF;*/
/*    border-radius: 50%;*/
/*    z-index: 99;*/
/*    position: relative;*/
/*    left: -10px;*/
/*    bottom: -16px;*/
/*}*/

/*.green{*/
/*    background: #4FB69D;*/
/*}*/
</style>