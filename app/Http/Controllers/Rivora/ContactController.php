<?php

namespace App\Http\Controllers\Rivora;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required','string','max:150'],
            'email' => ['required','email','max:190'],
            'phone' => ['required','string','max:40'],
            'message' => ['required','string','max:5000'],
        ]);
        $contact = ContactMessage::create($data + ['status' => 'new']);
        try {
            $to = config('rivora.contact_email');
            if ($to) {
                Mail::raw("New website enquiry\nName: {$contact->name}\nEmail: {$contact->email}\nPhone: {$contact->phone}\n\n{$contact->message}", function ($mail) use ($to, $contact) {
                    $mail->to($to)->subject('New Rivora website enquiry');
                    $mail->replyTo($contact->email, $contact->name);
                });
            }
        } catch (\Throwable $e) { Log::warning('Rivora contact notification failed: '.$e->getMessage()); }
        return back()->with('success', 'Thank you. Your message has been received.');
    }
}
