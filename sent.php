<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = htmlspecialchars(trim($_POST["name"]));
    $email = htmlspecialchars(trim($_POST["email"]));
    $message = htmlspecialchars(trim($_POST["message"]));

    $to = "kaparbekovislam8@gmail.com"; 
    $subject = "Сообщение с сайта ClothesRoom";

    $body = "Имя: $name\n";
    $body .= "Email: $email\n\n";
    $body .= "Сообщение:\n$message";

    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    if (mail($to, $subject, $body, $headers)) {
        echo "
        <html>
        <head>
          <meta charset='UTF-8'>
          <title>Сообщение отправлено</title>
          <style>
            body {
              font-family: Arial;
              background: #f6f6f6;
              text-align: center;
              padding-top: 100px;
            }
            .box {
              background: #fff;
              padding: 40px;
              display: inline-block;
              border-radius: 8px;
              box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            a {
              display: inline-block;
              margin-top: 20px;
              text-decoration: none;
              color: #fff;
              background: #111;
              padding: 10px 20px;
              border-radius: 4px;
            }
          </style>
        </head>
        <body>
          <div class='box'>
            <h2>Спасибо!</h2>
            <p>Ваше сообщение успешно отправлено.</p>
            <a href='contact.html'>Вернуться назад</a>
          </div>
        </body>
        </html>
        ";
    } else {
        echo "Ошибка отправки сообщения.";
    }
}
?>
