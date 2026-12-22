<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Rivora\PageController;
use App\Http\Controllers\Rivora\BookingController;
use App\Http\Controllers\Rivora\ContactController;
use App\Http\Controllers\RoomAvailabilityController;

Route::prefix('')->name('rivora.')->group(function () {
    Route::get('/', [PageController::class, 'home'])->name('home');
    Route::get('/home-1', [PageController::class, 'homeOne'])->name('home.one');
    Route::get('/home-2', [PageController::class, 'homeTwo'])->name('home.two');
    Route::get('/home-4', [PageController::class, 'homeFour'])->name('home.four');
    Route::get('/home-5', [PageController::class, 'homeFive'])->name('home.five');
    Route::get('/about', [PageController::class, 'about'])->name('about');
    Route::get('/facilities', [PageController::class, 'facilities'])->name('facilities');
    Route::get('/rooms', [PageController::class, 'rooms'])->name('rooms');
    Route::get('/rooms/interactive', [PageController::class, 'roomsInteractive'])->name('rooms.interactive');
    Route::get('/rooms/list', [PageController::class, 'roomsList'])->name('rooms.list');
    Route::get('/rooms/split', [PageController::class, 'roomsSplit'])->name('rooms.split');
    Route::get('/rooms/slider', [PageController::class, 'roomsSlider'])->name('rooms.slider');
    Route::get('/room/{slug}/availability', [BookingController::class, 'availability'])->name('room.availability');
    Route::get('/room/{slug?}', [PageController::class, 'roomSingle'])->name('room.single');
    Route::get('/reservation', [PageController::class, 'reservation'])->name('reservation');
    Route::post('/reservation', [BookingController::class, 'store'])->name('reservation.store');
    Route::get('/gallery', [PageController::class, 'gallery'])->name('gallery');
    Route::get('/gallery/carousel', [PageController::class, 'galleryCarousel'])->name('gallery.carousel');
    Route::get('/testimonials', [PageController::class, 'testimonials'])->name('testimonials');
    Route::get('/blog', [PageController::class, 'blog'])->name('blog');
    Route::get('/blog/{slug}', [PageController::class, 'blogSingle'])->name('blog.single');
    Route::get('/offers', [PageController::class, 'offers'])->name('offers');
    Route::get('/offers/{slug}', [PageController::class, 'offerSingle'])->name('offers.single');
    Route::get('/contact', [PageController::class, 'contact'])->name('contact');
    Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
    Route::post('/check-availability', [RoomAvailabilityController::class, 'checkAvailability']);
});
