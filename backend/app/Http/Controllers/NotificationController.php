<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Subscription;
use App\Models\User;
use Minishlink\WebPush\WebPush;
use Minishlink\WebPush\Subscription as WebPushSubscription;

class NotificationController extends Controller
{
    public function sendNotification($category, $notificationData)
    {
        $users = User::whereJsonContains('categories', $category)->get();
        $webPush = new WebPush([
            'VAPID' => [
                'subject' => config('services.vapid.subject'),
                'publicKey' => config('services.vapid.public_key'),
                'privateKey' => config('services.vapid.private_key')
            ]
        ]);

        foreach ($users as $user) {
            foreach ($user->subscriptions as $subscription) {
                $webPush->sendNotification(
                    WebPushSubscription::create(json_decode($subscription->data, true)),
                    json_encode($notificationData)
                );
            }
        }

        $webPush->flush();
    }
}
