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
                'subject' => 'mailto:example@yourdomain.org',
                'publicKey' => 'BLhpJg9gLK1ibIew88I1VgIdK-JMMFM_yyKLubK-21z3UeGeEFqpZJDcDCwBsb9vRIBoq8UZBiIjzbT3j6sTHN4',
                'privateKey' => 'PqfhwZly-Y3zSStPXBbMiw3PXtNXS-Zkb7NeKJ5Ai-o'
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
