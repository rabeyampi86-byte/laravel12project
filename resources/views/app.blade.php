<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'Laravel') }}</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <link rel="icon" href="{{ asset('rivora/images/icon.webp') }}" type="image/webp">
        <link rel="stylesheet" href="{{ asset('rivora/css/bootstrap.min.css') }}">
        <link rel="stylesheet" href="{{ asset('rivora/css/plugins.css') }}">
        <link rel="stylesheet" href="{{ asset('rivora/css/swiper.css') }}">
        <link rel="stylesheet" href="{{ asset('rivora/css/swiper-custom-1.css') }}">
        <link rel="stylesheet" href="{{ asset('rivora/css/daterangepicker.css') }}">
        <link rel="stylesheet" href="{{ asset('rivora/css/style.css') }}">
        <link rel="stylesheet" href="{{ asset('rivora/css/coloring.css') }}">
        <link rel="stylesheet" href="{{ asset('rivora/css/colors/scheme-01.css') }}">
        <link rel="stylesheet" href="{{ asset('rivora/css/custom-hotel.css') }}">

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
        <script src="{{ asset('rivora/js/vendors.js') }}"></script>
        <script src="{{ asset('rivora/js/designesia.js') }}"></script>
        <script src="{{ asset('rivora/js/select2.js') }}"></script>
        <script src="{{ asset('rivora/js/swiper.js') }}"></script>
        <script src="{{ asset('rivora/js/custom-swiper-1.js') }}"></script>
        <script src="{{ asset('rivora/js/custom-swiper-2.js') }}"></script>
        <script src="{{ asset('rivora/js/moment.js') }}"></script>
        <script src="{{ asset('rivora/js/daterangepicker.js') }}"></script>
        <script src="{{ asset('rivora/js/custom-datepicker-in-out.js') }}"></script>

    </body>
</html>
