<?php
include 'config.php';

// Destroy session
session_destroy();

redirect('index.php');
?>
