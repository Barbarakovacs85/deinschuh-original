<?php
// receive JSON from React fetch
$data = json_decode(file_get_contents("php://input"), true);

// Kapott adatok
$shoe = $data['selectedShoe'];
$size = $data['selectedSize'];
$name = $data['name'];
$email = $data['email'];

// Címzett a feladathoz
$to = "berron@alfamarketinggroup.hu";
$subject = "Új cipő rendelés érkezett!";

// Üzenet
$message = "Rendelés részletei:\n";
$message .= "Cipő: $shoe\n";
$message .= "Méret: $size\n";
$message .= "Név: $name\n";
$message .= "E-mail: $email\n";

// Fejlécek
$headers = "From: no-reply@localhost.com" . "\r\n";

// Küldés
if(mail($to, $subject, $message, $headers)){
    echo "Rendelés elküldve!";
} else {
    echo "Hiba történt az e-mail küldésekor.";
}
?>
