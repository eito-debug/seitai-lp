const submitBtn = document.getElementById("submitBtn")
const userName = document.getElementById("userName")
const userPhone = document.getElementById("userPhone")
const userEmail = document.getElementById("userEmail")
const userMenu = document.getElementById("userMenu")
const formMessage = document.getElementById("formMessage")

submitBtn.addEventListener("click", function() {
  const name = userName.value
  const phone = userPhone.value
  const email = userEmail.value
  const menu = userMenu.value

  if (name === "" || phone === "" || email === "") {
    formMessage.textContent = "お名前・電話番号・メールアドレスを入力してください"
    formMessage.style.color = "red"
  } else {
    formMessage.textContent = name + "様、ご予約ありがとうございます！確認のご連絡をお送りします。"
    formMessage.style.color = "#2c5f2e"
    userName.value = ""
    userPhone.value = ""
    userEmail.value = ""
    userMenu.value = ""
  }
})