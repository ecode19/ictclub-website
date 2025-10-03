<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Service Worker</title>

</head>

<body>
    <script>
        navigator.serviceWorker.register("worker.js").then(function(registration) {
            console.log('Service Worker registered with scope:', registration.scope);
        }).catch(function(error) {
            console.log('Service Worker registration failed:', error);
        });

        function requestPermission() {
            Notification.requestPermission().then((permission) => {
                if (permission === "granted") {
                    navigator.serviceWorker.ready.then((sw) => {
                        sw.pushManager.subscribe({
                            userVisibleOnly: true,
                            applicationServerKey: "BLhpJg9gLK1ibIew88I1VgIdK-JMMFM_yyKLubK-21z3UeGeEFqpZJDcDCwBsb9vRIBoq8UZBiIjzbT3j6sTHN4"
                        }).then((subscription) => {
                            fetch('/push/push-subscribe', {
                                method: "post",
                                body: JSON.stringify(subscription)
                            }).then(() => alert('Subscription successful!'));
                        });
                    });
                }
            });
        }
        </script>

        <button class="btn btn-success" onclick="requestPermission()">Enable Notification</button>
    {{-- [
        "publicKey" => "BLhpJg9gLK1ibIew88I1VgIdK-JMMFM_yyKLubK-21z3UeGeEFqpZJDcDCwBsb9vRIBoq8UZBiIjzbT3j6sTHN4",
        "privateKey" => "PqfhwZly-Y3zSStPXBbMiw3PXtNXS-Zkb7NeKJ5Ai-o",
      ] --}}
    {{-- <script>
        navigator.serviceWorker.register("worker.js").then(function(registration) {
            console.log('Service Worker registered with scope:', registration.scope);
        }).catch(function(error) {
            console.log('Service Worker registration failed:', error);
        });

        function requestPermission() {
            Notification.requestPermission().then((permission) => {
                if (permission === "granted") {
                    //TODO...
                    navigator.serviceWorker.ready.then((sw) => {
                        //subscribe
                        sw.pusManager.subscribe({
                            userVisibleOnly: true,
                            applicationServerKey: "BLhpJg9gLK1ibIew88I1VgIdK-JMMFM_yyKLubK-21z3UeGeEFqpZJDcDCwBsb9vRIBoq8UZBiIjzbT3j6sTHN4"
                        }).then((subscription) => {
                            fetch('/push/push-subscribe', {
                                method: "post",
                                body: JSON.stringify(subscription)
                            }).then(alert('ok'));
                        });
                    });
                    // console.log('Notification permission granted.');
                }
                //  else {
                //     console.log('Notification permission denied.');
                // }
            });
        }
    </script>

    <button class="btn btn-success" onclick="requestPermission()">Enable Notification</button> --}}

</body>

</html>
