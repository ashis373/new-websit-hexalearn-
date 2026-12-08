<?php
require_once __DIR__ . '/../backend/db.php';
$pdo = Database::getConnection();
$roles = $pdo->query("SELECT * FROM admin_roles")->fetchAll();
echo "admin_roles:\n";
print_r($roles);

$users = $pdo->query("SELECT * FROM admin_users")->fetchAll();
echo "admin_users:\n";
print_r($users);
