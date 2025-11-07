
  var CACHE_NAME = 'dca5-cache-v5.0632031';
	var urlsToCache = [
	  'login.html', 
	  'index.html',
	  'indexmsgpush.html',
	  'imagecap.html',
	  'address.html',
	  'addaddr.html',
	  'attempt.html',
	  'complete.html',
	  'register.html',
	  'agencyup.html',
	  'agencies.html',
	  'jobqueue.html',
	  'gallery.html',
	  'uploadphoto.html',
	  'barscan.html',
	  'messages.html',
	  'msgsend.html',
	  'msgreply.html', 
	  'msgbreply.html',
	  'css/jquery.mobile-1.4.5.min.css',
	  'css/jqm-demos.css',
	  'css/jqmobilecust.css',
	  'css/normalize.css',
	  'css/milligram.min.css',
	  'css/notifications.css',
	  'assets/images/add.png',
	  'assets/images/delete.png',
	  'assets/images/camera.png',
	  'assets/images/upload.png',
	  'assets/images/barcode-icon-18-32.png',
	  'css/imagestyle.css',
	  'css/util.css',
	  'css/main.css',
	  'js/jquery-3.5.1.min.js',
	  'js/alasql.js',
	  'js/login.page.js',
	  'js/index.page.js',
	  'js/hminst.page.js',
	  'js/piexif.js', 
	  'js/imagecap.page.js',
	  'js/address.page.js',
	  'js/addaddr.page.js',
	  'js/attempt.page.js',
	  'js/complete.page.js',
	  'js/register.page.js',
	  'js/agencyup.page.js',
	  'js/agency.page.js',
	  'js/gallery.page.js',
	  'js/jobq.page.js',
	  'js/common.js',
	  'js/jquery.js',
	  'js/jquery.mobile-1.4.5.js',
	  'newstuff/index1.js',
	  'js/filterdrop1.js',
	  'js/uploadphoto.page.js',
	  'js/pwacompat.min.js',
	  'js/jquery1.11.0.min_bar.js',
	  'js/zxinglib.js',
	  'js/barscan.js',
	  'js/download.js',
	  'js/adapter-latest.js',
	  'js/msg.page.js',
	  'js/msgsnd.page.js',
	  'js/msgreply.page.js',
	  'js/msgnreply.page.js',
	  'js/notifications_un.js',
	  'js/firebase-app-compat.js',
	  'js/firebase-messaging-compat.js',
	  'assets/images/logo.png',
	  'assets/images/rocketservebg_whitebg.png',
	  'fonts/font-awesome-4.7.0/css/font-awesome.min.css',
	  'fonts/font-awesome-4.7.0/fonts/fontawesome-webfont.woff2?v=4.7.0',
	  'fonts/font-awesome-4.7.0/fonts/fontawesome-webfont.woff?v=4.7.0',
	  'fonts/font-awesome-4.7.0/fonts/fontawesome-webfont.ttf?v=4.7.0',
	  'vendors/fontawesome/all.min.js',
	  'vendors/bootstrap/bootstrap.min.js',
	  'vendors/anchorjs/anchor.min.js',
	  'vendors/is/is.min.js',
	  'vendors/lodash/lodash.min.js',
	  'vendors/feather-icons/feather.min.js',
	  'vendors/popper/popper.min.js',
	  'vendors/simplebar/simplebar.min.css',
	  'assets/js/phoenix.js',
	  'assets/js/shared.js',
	  'assets/js/config.js',
	  'assets/css/select2.min.css',
	  'assets/js/select2.min.js',
	  'js/getlocation.js',
	  'css/bootstrap.min.css',
	  'assets/css/theme-rtl.min.css',
	  'assets/css/theme.min.css',
	  'assets/css/user-rtl.min.css',
	  'assets/css/user.min.css',
	  'assets/js/tom-select.complete.min.js',
	  'assets/css/tom-select.css',
	  'css/leaflet.css',
	  'js/leaflet.js',
	  'assets/images/marker-icon.png',
	  'assets/images/marker-shadow.png',
	  'navigations.php',
	  'assets/js/leaflet.js',
	  'assets/js/mapquest-maps.js',
	  'map.html',
	  'js/map.js',
	  'assets/css/mapquest-maps.css',
	  'assets/css/leaflet.css',
	  'assets/css/L.Control.Locate.min.css',
	  'assets/js/L.Control.Locate.min.js',
	  'jobscreen.html',
	  'js/jobscreen.js',
	  'assets/css/jquery.dataTables.min.css',
	  'assets/js/jquery.dataTables.min.js',
	];

self.addEventListener('install', function(event) {
  // Perform install steps
  event.waitUntil(
	caches.open(CACHE_NAME)
	  .then(function(cache) {
		console.log('Opened cache');
		return cache.addAll(urlsToCache);
	  })
  );
});


self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Cache hit - return response
        if (response) {
          return response;
        }

        return fetch(event.request).then(
          function(response) {
            // Check if we received a valid response
            if(!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // IMPORTANT: Clone the response. A response is a stream
            // and because we want the browser to consume the response
            // as well as the cache consuming the response, we need
            // to clone it so we have two streams.
            var responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then(function(cache) {
                cache.put((event.request,{method: "POST"}), responseToCache);
              });

            return response;
          }
        );
      })
    );
});

self.addEventListener('activate', function(event) {

  var cacheAllowlist = ['dca5-cache-v5.0632031'];

  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheAllowlist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});


importScripts('js/firebase-app-compat.js');
importScripts('js/firebase-messaging-compat.js');

// Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  var firebaseConfig = {
    apiKey: "AIzaSyDrimMFtLjbaOfE9nv-MldE7G0wJuVbLms",
	authDomain: "dcaapp-726c6.firebaseapp.com",
	projectId: "dcaapp-726c6",
	storageBucket: "dcaapp-726c6.appspot.com",
	messagingSenderId: "924549857848",
	appId: "1:924549857848:web:ec2f9c4541491c6889dccd"
  };
  // Initialize Firebase
  //firebase.initializeApp(firebaseConfig);
  //firebase.analytics();


// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);


// Initialize Firebase Cloud Messaging and get a reference to the service
const messaging = firebase.messaging();

/* import { getMessaging } from "./js/firebase-messaging.js";
import { onBackgroundMessage } from "./sw.js"; */

// If you would like to customize notifications that are received in the
// background (Web app is closed or not in browser focus) then you should
// implement this optional method.
// Keep in mind that FCM will still show notification messages automatically 
// and you should use data messages for custom notifications.
// For more info see: 
// https://firebase.google.com/docs/cloud-messaging/concept-options

//const messaging = getMessaging();
messaging.onBackgroundMessage((payload) => {
	
//messaging.setBackgroundMessageHandler(function(payload) {

	console.log('[sw.js] Received background message ', payload);
	/* var fireresult = alasql("SELECT * FROM fireparam ORDER BY fireprid DESC LIMIT 1");
	var currentToken = fireresult[0]['currentToken'];  
	console.log(currentToken);*/
  
	/* 
	$.ajax({
		type: 'POST',
		url: "transpushnew.php",
		data: {currentToken:currentToken},
		success: function(resultData) 
		{ 
			//console.log(resultData);
			//alert("Save Complete") 
		}
	}); */
	
	
	
  // Customize notification here
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: 'firebase-logo.png',
	data: {
            url: "https://rocket.loyalpuppy.com/msgbreply.html?casenumber="+payload.data.casenumber+"&jobnumber="+payload.data.jobnumber+"&agencyid="+payload.data.agencyid+"&msgid="+payload.data.msgid
        }
  }; 
  
  self.registration.showNotification(notificationTitle,notificationOptions);
});

self.addEventListener('notificationclick', function (event) {
    console.log("notificationclick", event)
    var urlToRedirect = event.notification.data.url;
    event.notification.close();
    event.waitUntil(self.clients.openWindow(urlToRedirect));
});