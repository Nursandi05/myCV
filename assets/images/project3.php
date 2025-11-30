<?php
// Generate a simple placeholder image
header('Content-Type: image/png');
$image = imagecreate(400, 300);
$bg = imagecolorallocate($image, 50, 50, 50); // Dark grey background
$text_color = imagecolorallocate($image, 150, 200, 150); // Teal text color

// Add "Project 3" text
imagestring($image, 5, 150, 140, 'Project 3', $text_color);

imagepng($image);
imagedestroy($image);
?>