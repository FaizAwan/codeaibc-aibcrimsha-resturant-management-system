<?php
// Run from the command line: php server/tools/hash.php "mypassword"
// Prints a password_hash you can paste into the users table.
if (PHP_SAPI !== 'cli') {
    exit("Run this from the command line.\n");
}
echo password_hash($argv[1] ?? 'demo1234', PASSWORD_DEFAULT) . PHP_EOL;