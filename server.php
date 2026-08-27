<?php

/**
 * Servidor de desarrollo PHP para Lugares Comida UNAG
 * Enruta peticiones a archivos estáticos o a dist/index.html
 */

$uri = urldecode(
    parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH)
);

// Ruta a la carpeta dist o raíz
$publicDir = __DIR__ . '/dist';
$file = $publicDir . $uri;

// Si no se ha compilado dist, verificar si existe index.html en raíz
if (!is_dir($publicDir) || !file_exists($publicDir . '/index.html')) {
    $publicDir = __DIR__;
    $file = $publicDir . $uri;
}

// Si el archivo solicitado existe y no es un directorio, servirlo directamente
if ($uri !== '/' && file_exists($file) && !is_dir($file)) {
    $extension = pathinfo($file, PATHINFO_EXTENSION);
    $mimeTypes = [
        'css'  => 'text/css; charset=UTF-8',
        'js'   => 'application/javascript; charset=UTF-8',
        'mjs'  => 'application/javascript; charset=UTF-8',
        'json' => 'application/json; charset=UTF-8',
        'svg'  => 'image/svg+xml',
        'png'  => 'image/png',
        'jpg'  => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'gif'  => 'image/gif',
        'webp' => 'image/webp',
        'ico'  => 'image/x-icon',
        'woff' => 'font/woff',
        'woff2'=> 'font/woff2',
        'ttf'  => 'font/ttf',
    ];

    if (isset($mimeTypes[$extension])) {
        header('Content-Type: ' . $mimeTypes[$extension]);
    }
    
    readfile($file);
    exit;
}

// Para SPA o ruta raíz, servir index.html
$indexFile = file_exists(__DIR__ . '/dist/index.html') 
    ? __DIR__ . '/dist/index.html' 
    : __DIR__ . '/index.html';

header('Content-Type: text/html; charset=UTF-8');
readfile($indexFile);
exit;
